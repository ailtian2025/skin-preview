import path from 'node:path'
import type { Rule } from 'eslint'

/**
 * 组合部件的目录约定（详见 AGENTS.md「组合部件的目录与样式」），与 src/widgets/registry.ts 的自动收集规则一致：
 *
 * - 组合部件按使用范围分组：src/widgets/<分组>/<部件>/，分组和部件目录名都用小写短横线；
 *   home/ 放首页专用的部件，common/ 放多个页面共用的部件。
 * - src/widgets/ 下只允许 registry.ts 和分组目录；分组目录下只允许部件目录。
 * - 部件目录第一层的 .vue 文件都是样式，用样式编号命名：1.vue、2.vue……，例如 home/top-nav/1.vue；
 *   样式内部的子组件放在子目录中（如 parts/）。
 * - 部件目录之外只能引入 @/widgets/registry（取组件）和 @/widgets/<分组>/<部件>/types（类型），
 *   不能直接引入某个样式或部件内部文件。
 * - 分组之间的依赖：common 只能引用 common；其他分组只能引用本分组和 common，不能引用别的页面分组。
 */

const REGISTRY = 'registry.ts'
const COMMON = 'common'
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/

const toPosix = (p: string) => p.split(path.sep).join('/')

function isInside(dir: string, child: string) {
  const relative = path.relative(dir, child)
  return relative !== '' && !relative.startsWith('..') && !path.isAbsolute(relative)
}

function resolveImport(source: string, filename: string, src: string): string | null {
  if (source.startsWith('@/')) return path.join(src, source.slice(2))
  if (source.startsWith('.')) return path.resolve(path.dirname(filename), source)
  return null
}

const rule: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: { description: '组合部件按分组和目录约定组织，外部只通过 registry 和 types 引用' },
    schema: [],
  },
  create(context) {
    const filename = context.filename
    const src = path.join(context.cwd, 'src')
    const widgets = path.join(src, 'widgets')
    const rel = (p: string) => toPosix(path.relative(widgets, p))

    const inWidgets = isInside(widgets, filename)
    const parts = inWidgets ? rel(filename).split('/') : []
    const ownGroup = parts.length > 2 ? (parts[0] ?? '') : null
    const ownWidgetDir = parts.length > 2 ? path.join(widgets, parts[0] ?? '', parts[1] ?? '') : null

    return {
      Program(node) {
        if (!inWidgets) return
        const report = (message: string) => context.report({ node, message })

        if (parts.length === 1) {
          if (parts[0] !== REGISTRY) {
            report(
              `src/widgets/ 下只允许 ${REGISTRY}；组合部件需要放在分组目录中：src/widgets/<分组>/<部件>/（当前为 widgets/${parts[0]}）。`,
            )
          }
          return
        }

        const group = parts[0] ?? ''
        if (!KEBAB.test(group)) {
          report(`组合部件的分组目录名需使用小写短横线，例如 home、common（当前为 widgets/${group}）。`)
          return
        }

        if (parts.length === 2) {
          report(
            `分组目录 widgets/${group}/ 下只允许部件目录；文件需要放在部件目录中：src/widgets/${group}/<部件>/（当前为 widgets/${group}/${parts[1]}）。`,
          )
          return
        }

        const widget = parts[1] ?? ''
        if (!KEBAB.test(widget)) {
          report(
            `组合部件目录名需使用小写短横线，例如 top-nav（当前为 widgets/${group}/${widget}）。`,
          )
          return
        }

        // 部件目录第一层的 .vue 是样式，需用编号命名才会被 registry 收集
        const file = parts[2] ?? ''
        if (parts.length === 3 && file.endsWith('.vue') && !/^[1-9]\d*\.vue$/.test(file)) {
          report(
            `组合部件 ${group}/${widget} 的样式文件需用样式编号命名，例如 1.vue、2.vue（当前为 ${file}）；样式内部的子组件请放到子目录中，如 widgets/${group}/${widget}/parts/。`,
          )
        }
      },
      ImportDeclaration(node) {
        const target = resolveImport(String(node.source.value), filename, src)
        if (!target || !isInside(widgets, target)) return

        const targetParts = rel(target).split('/')
        // 注册表任何地方都可以引入
        if (targetParts.length === 1 && targetParts[0]?.replace(/\.ts$/, '') === 'registry') return

        const targetGroup = targetParts[0] ?? ''
        const targetDir = path.join(widgets, targetGroup, targetParts[1] ?? '')
        // 部件目录内部可以互相引用
        if (ownWidgetDir === targetDir) return

        const isTypes =
          targetParts.length === 3 && targetParts[2]?.replace(/\.ts$/, '') === 'types'
        if (!isTypes) {
          context.report({
            node,
            message: `不要直接引入 widgets/${rel(target)}：组合部件请通过 @/widgets/registry 的 resolveWidget() 取得，类型从 @/widgets/<分组>/<部件>/types 引入。`,
          })
          return
        }

        // 类型文件在部件之外都可以引入；部件之间的引用需遵守分组依赖
        if (ownGroup === null || targetGroup === COMMON || targetGroup === ownGroup) return
        context.report({
          node,
          message:
            ownGroup === COMMON
              ? `widgets/${COMMON} 中的部件只能引用 widgets/${COMMON}，不能依赖页面分组 widgets/${targetGroup}；如果需要共用，把它移到 widgets/${COMMON}。`
              : `widgets/${ownGroup} 中的部件只能引用本分组和 widgets/${COMMON}，不能依赖 widgets/${targetGroup}；如果需要共用，把它移到 widgets/${COMMON}。`,
        })
      },
    }
  },
}

export default rule
