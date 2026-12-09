import { existsSync } from 'node:fs'
import path from 'node:path'
import type { Rule } from 'eslint'

/**
 * views 与 features 一一对应（详见 AGENTS.md「views 与 features 的对应关系」）：
 *
 * - 页面文件必须是 src/views/<页面>/index.vue。
 * - 每个页面必须有对应的视图入口 src/features/<页面>/index.vue，并且页面只能引入这一个 features 文件。
 * - src/features/<页面>/ 下的文件只能引入本页面目录下的 features 和 features/common。
 * - 除 features/common（多页面共用）和 features/shell（应用外壳）外，features 下的目录都必须对应一个页面。
 */

const SHARED_DIRS = ['common', 'shell'] as const

const toPosix = (p: string) => p.split(path.sep).join('/')

/** child 是否在 dir 之内（不含 dir 本身）。 */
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
    docs: { description: 'views 与 features 目录一一对应' },
    schema: [],
  },
  create(context) {
    const filename = context.filename
    const src = path.join(context.cwd, 'src')
    const views = path.join(src, 'views')
    const features = path.join(src, 'features')
    const rel = (base: string, p: string) => toPosix(path.relative(base, p))

    // ---------- views ----------
    if (isInside(views, filename)) {
      if (path.extname(filename) !== '.vue') return {}

      if (path.basename(filename) !== 'index.vue') {
        return {
          Program(node) {
            context.report({
              node,
              message: `页面文件必须命名为 views/<页面>/index.vue，当前为 views/${rel(views, filename)}。`,
            })
          },
        }
      }

      const page = rel(views, path.dirname(filename))
      const expected = path.join(features, page, 'index.vue')
      let imported = false

      return {
        ImportDeclaration(node) {
          const target = resolveImport(String(node.source.value), filename, src)
          if (!target || !isInside(features, target)) return
          if (path.resolve(target) === expected) {
            imported = true
            return
          }
          context.report({
            node,
            message: `页面 views/${page} 只能引入对应的视图入口 features/${page}/index.vue，不能引入 features/${rel(features, target)}；其他视图请在 features/${page}/index.vue 中组合。`,
          })
        },
        'Program:exit'(node) {
          if (!existsSync(expected)) {
            context.report({
              node,
              message: `缺少与页面对应的视图入口 features/${page}/index.vue。`,
            })
          } else if (!imported) {
            context.report({
              node,
              message: `页面 views/${page} 应渲染对应的视图入口 features/${page}/index.vue。`,
            })
          }
        },
      }
    }

    // ---------- features ----------
    if (!isInside(features, filename)) return {}

    const top = rel(features, filename).split('/')[0]
    let allowedDirs: string[]

    if ((SHARED_DIRS as readonly string[]).includes(top)) {
      // common 只能引用 common；shell 可以引用 common 和 shell
      allowedDirs =
        top === 'common'
          ? [path.join(features, 'common')]
          : [path.join(features, 'common'), path.join(features, 'shell')]
    } else {
      // 找到文件所属的页面：离文件最近、且在 views 中有 index.vue 的目录
      let pageDir: string | null = null
      for (let dir = path.dirname(filename); isInside(features, dir); dir = path.dirname(dir)) {
        if (existsSync(path.join(views, rel(features, dir), 'index.vue'))) {
          pageDir = dir
          break
        }
      }

      if (!pageDir) {
        const dir = rel(features, path.dirname(filename))
        return {
          Program(node) {
            context.report({
              node,
              message: `features/${dir} 没有对应的页面 views/${dir}/index.vue。features 目录需与 views 一一对应；多页面共用的视图放 features/common，应用外壳的视图放 features/shell。`,
            })
          },
        }
      }
      allowedDirs = [pageDir, path.join(features, 'common')]
    }

    return {
      ImportDeclaration(node) {
        const target = resolveImport(String(node.source.value), filename, src)
        if (!target || !isInside(features, target)) return
        if (allowedDirs.some((dir) => isInside(dir, target))) return
        context.report({
          node,
          message: `features/${rel(features, filename)} 只能引入 ${allowedDirs
            .map((dir) => `features/${rel(features, dir)}`)
            .join('、')} 下的视图，不能引入 features/${rel(features, target)}。`,
        })
      },
    }
  },
}

export default rule
