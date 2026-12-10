import { globalIgnores } from 'eslint/config'
import type { Linter } from 'eslint'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
import pluginOxlint from 'eslint-plugin-oxlint'
import skipFormatting from 'eslint-config-prettier/flat'
import viewFeatureMapping from './eslint/rules/view-feature-mapping.ts'
import widgetStructure from './eslint/rules/widget-structure.ts'

// To allow more languages other than `ts` in `.vue` files, uncomment the following lines:
// import { configureVueProject } from '@vue/eslint-config-typescript'
// configureVueProject({ scriptLangs: ['ts', 'tsx'] })
// More info at https://github.com/vuejs/eslint-config-typescript/#advanced-setup

// 项目自定义规则（目录结构约定，详见 AGENTS.md）
const appPlugin = {
  rules: {
    'view-feature-mapping': viewFeatureMapping,
    'widget-structure': widgetStructure,
  },
}

// 分层依赖规则（详见 AGENTS.md）：views → features → widgets → components
const forbid = (dirs: string[], message: string) => ({
  // 同时匹配目录本身（如 @/router、@/i18n 的 index.ts）和目录下的文件
  group: dirs.flatMap((dir) => [`@/${dir}`, `@/${dir}/**`, `**/${dir}`, `**/${dir}/**`]),
  message,
})

// 多语言：features 只能用 useI18n() 读取文案；widgets / components 不感知语言，文案由上层传入
const i18nReadOnly = {
  name: 'vue-i18n',
  allowImportNames: ['useI18n'],
  message:
    'features 只能用 useI18n() 读取文案，切换语言请在 views 中调用 useLocaleStore().setLocale()。',
}
const i18nForbidden = {
  name: 'vue-i18n',
  message: 'widgets / components 不感知多语言，文案由上层翻译后通过 props 或插槽传入。',
}

// features / widgets / components 只做渲染：不碰路由、状态、请求，也不能反向依赖上层
const layerRules = (
  upperLayers: string[],
  message: string,
  i18n: typeof i18nReadOnly | typeof i18nForbidden,
): Linter.RulesRecord => ({
  'no-restricted-imports': [
    'error',
    {
      paths: [
        { name: 'vue-router', message: '路由只能在 views 中使用。' },
        { name: 'pinia', message: '状态管理只能在 views 中使用。' },
        i18n,
      ],
      patterns: [
        forbid(['stores', 'router', 'i18n'], 'stores / router / i18n 只能在 views 中使用。'),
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
    // 页面 views/<page>/index.vue 与视图入口 features/<page>/index.vue 统一命名为 index.vue，
    // 组合部件的样式 widgets/<分组>/<部件>/<编号>.vue 用编号命名；它们只按路径引入或由 registry 动态加载，不会与 HTML 标签冲突
    name: 'app/index-file-name',
    files: ['src/views/**/index.vue', 'src/features/**/index.vue', 'src/widgets/*/*/[0-9]*.vue'],
    rules: {
      'vue/multi-word-component-names': 'off',
    },
  },
  {
    // views 与 features 一一对应（规则实现见 eslint/rules/view-feature-mapping.ts）
    name: 'app/view-feature-mapping',
    files: ['src/views/**/*.{vue,ts}', 'src/features/**/*.{vue,ts}'],
    plugins: { app: appPlugin },
    rules: {
      'app/view-feature-mapping': 'error',
    },
  },
  {
    // 组合部件按分组放在 widgets/<分组>/<部件>/，样式用编号命名，外部只能通过 registry 和 types 引入（规则实现见 eslint/rules/widget-structure.ts）
    name: 'app/widget-structure',
    files: ['src/**/*.{vue,ts}'],
    plugins: { app: appPlugin },
    rules: {
      'app/widget-structure': 'error',
    },
  },
  {
    name: 'app/layer-views',
    files: ['src/views/**/*.{vue,ts}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            forbid(['components', 'widgets'], 'views 不直接渲染组件，请把视图封装到 features 中。'),
          ],
        },
      ],
    },
  },
  {
    name: 'app/layer-features',
    files: ['src/features/**/*.{vue,ts}'],
    rules: layerRules(['views'], 'features 不能依赖 views。', i18nReadOnly),
  },
  {
    name: 'app/layer-widgets',
    files: ['src/widgets/**/*.{vue,ts}'],
    rules: layerRules(
      ['views', 'features'],
      'widgets 只能依赖 components 和其他 widgets。',
      i18nForbidden,
    ),
  },
  {
    name: 'app/layer-components',
    files: ['src/components/**/*.{vue,ts}'],
    rules: layerRules(
      ['views', 'features', 'widgets'],
      'components 只能依赖 components。',
      i18nForbidden,
    ),
  },
  {
    // 已关闭全局注入（globalInjection: false），模板里的 $t 等在运行时不存在
    name: 'app/i18n-no-global',
    files: ['src/**/*.vue'],
    rules: {
      'vue/no-restricted-syntax': [
        'error',
        {
          selector: 'Identifier[name=/^\\$(t|rt|te|tm|d|n)$/]',
          message: '请在 <script setup> 中用 const { t } = useI18n() 取得翻译函数。',
        },
      ],
    },
  },

  skipFormatting,
)
