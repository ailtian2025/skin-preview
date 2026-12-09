import { globalIgnores } from 'eslint/config'
import type { Linter } from 'eslint'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
import pluginOxlint from 'eslint-plugin-oxlint'
import skipFormatting from 'eslint-config-prettier/flat'

// To allow more languages other than `ts` in `.vue` files, uncomment the following lines:
// import { configureVueProject } from '@vue/eslint-config-typescript'
// configureVueProject({ scriptLangs: ['ts', 'tsx'] })
// More info at https://github.com/vuejs/eslint-config-typescript/#advanced-setup

// 分层依赖规则（详见 AGENTS.md）：views → features → widgets → components
const forbid = (dirs: string[], message: string) => ({
  group: dirs.flatMap((dir) => [`@/${dir}/**`, `**/${dir}/**`]),
  message,
})

// features / widgets / components 只做渲染：不碰路由、状态、请求，也不能反向依赖上层
const layerRules = (upperLayers: string[], message: string): Linter.RulesRecord => ({
  'no-restricted-imports': [
    'error',
    {
      paths: [
        { name: 'vue-router', message: '路由只能在 views 中使用。' },
        { name: 'pinia', message: '状态管理只能在 views 中使用。' },
      ],
      patterns: [
        forbid(['stores', 'router'], 'stores / router 只能在 views 中使用。'),
        forbid(upperLayers, message),
      ],
    },
  ],
  'no-restricted-globals': [
    'error',
    { name: 'fetch', message: '请求只能在 views 中发起，通过 props 传入数据。' },
  ],
})

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{vue,ts,mts,tsx}'],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  ...pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,

  ...pluginOxlint.buildFromOxlintConfigFile('.oxlintrc.json'),

  {
    name: 'app/layer-views',
    files: ['src/views/**/*.{vue,ts}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            forbid(
              ['components', 'widgets'],
              'views 不直接渲染组件，请把视图封装到 features 中。',
            ),
          ],
        },
      ],
    },
  },
  {
    name: 'app/layer-features',
    files: ['src/features/**/*.{vue,ts}'],
    rules: layerRules(['views'], 'features 不能依赖 views。'),
  },
  {
    name: 'app/layer-widgets',
    files: ['src/widgets/**/*.{vue,ts}'],
    rules: layerRules(['views', 'features'], 'widgets 只能依赖 components 和其他 widgets。'),
  },
  {
    name: 'app/layer-components',
    files: ['src/components/**/*.{vue,ts}'],
    rules: layerRules(['views', 'features', 'widgets'], 'components 只能依赖 components。'),
  },

  skipFormatting,
)
