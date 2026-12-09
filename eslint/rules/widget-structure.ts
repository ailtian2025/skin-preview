import path from 'node:path'
import type { Rule } from 'eslint'

/**
 * 组合部件的目录约定（详见 AGENTS.md「组合部件的目录与样式」），与 src/widgets/registry.ts 的自动收集规则一致：
 *
 * - 每个组合部件一个目录：src/widgets/<部件>/，目录名用小写短横线；src/widgets/ 下只允许 registry.ts。
 * - 部件目录第一层的 .vue 文件都是样式，用样式编号命名：1.vue、2.vue……，例如 tab-bar/1.vue；
 *   样式内部的子组件放在子目录中（如 parts/）。
 * - 部件目录之外只能引入 @/widgets/registry（取组件）和 @/widgets/<部件>/types（类型），
 *   不能直接引入某个样式或部件内部文件。
 */

const REGISTRY = 'registry.ts'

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
    docs: { description: '组合部件按目录约定组织，外部只通过 registry 和 types 引用' },
    schema: [],
  },
  create(context) {
    const filename = context.filename
    const src = path.join(context.cwd, 'src')
    const widgets = path.join(src, 'widgets')
    const rel = (p: string) => toPosix(path.relative(widgets, p))

    const inWidgets = isInside(widgets, filename)
    const parts = inWidgets ? rel(filename).split('/') : []
    const ownWidgetDir = parts.length > 1 ? path.join(widgets, parts[0] ?? '') : null

    return {
      Program(node) {
        if (!inWidgets) return
        const report = (message: string) => context.report({ node, message })

        if (parts.length === 1) {
          if (parts[0] !== REGISTRY) {
            report(
              `src/widgets/ 下只允许 ${REGISTRY}；组合部件需要放在自己的目录中：src/widgets/<部件>/（当前为 widgets/${parts[0]}）。`,
            )
          }
          return
        }

        const widget = parts[0] ?? ''
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(widget)) {
          report(`组合部件目录名需使用小写短横线，例如 tab-bar（当前为 widgets/${widget}）。`)
          return
        }

        // 部件目录第一层的 .vue 是样式，需用编号命名才会被 registry 收集
        const file = parts[1] ?? ''
        if (parts.length === 2 && file.endsWith('.vue') && !/^[1-9]\d*\.vue$/.test(file)) {
          report(
            `组合部件 ${widget} 的样式文件需用样式编号命名，例如 1.vue、2.vue（当前为 ${file}）；样式内部的子组件请放到子目录中，如 widgets/${widget}/parts/。`,
          )
        }
      },
      ImportDeclaration(node) {
        const target = resolveImport(String(node.source.value), filename, src)
        if (!target || !isInside(widgets, target)) return

        const targetParts = rel(target).split('/')
        // 注册表任何地方都可以引入
        if (targetParts.length === 1 && targetParts[0]?.replace(/\.ts$/, '') === 'registry') return

        const targetDir = path.join(widgets, targetParts[0] ?? '')
        // 部件目录内部可以互相引用
        if (ownWidgetDir === targetDir) return
        // 类型文件可以在任何地方引入
        if (targetParts.length === 2 && targetParts[1]?.replace(/\.ts$/, '') === 'types') return

        context.report({
          node,
          message: `不要直接引入 widgets/${rel(target)}：组合部件请通过 @/widgets/registry 的 resolveWidget() 取得，类型从 @/widgets/${targetParts[0]}/types 引入。`,
        })
      },
    }
  },
}

export default rule
