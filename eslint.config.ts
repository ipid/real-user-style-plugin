import pluginVue from 'eslint-plugin-vue'
import { defineConfigWithVueTs, vueTsConfigs, configureVueProject } from '@vue/eslint-config-typescript'
import pluginVitest from '@vitest/eslint-plugin'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'

// 关于更多详情，请参考 https://github.com/vuejs/eslint-config-typescript/#advanced-setup
configureVueProject({ scriptLangs: ['ts', 'tsx'] })

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{ts,mts,tsx,vue,js,jsx,cjs,mjs}'],
  },

  {
    name: 'app/files-to-ignore',
    ignores: ['**/dist/**', '**/dist-ssr/**', '**/coverage/**'],
  },

  pluginVue.configs['flat/recommended'],
  vueTsConfigs.strictTypeChecked,
  vueTsConfigs.stylisticTypeChecked,

  {
    // Vitest 测试文件相关文件专属规则
    ...pluginVitest.configs.recommended,
    files: ['src/**/__tests__/*', '**/*.{test,spec}.?(c|m)[jt]s?(x)'],
  },

  /** 跳过格式化相关的规则（例如 max-lines），防止和 prettier 冲突 */
  skipFormatting,

  /**
   * ——————————————— 自定义规则 ———————————————
   * —— 以下是模板偏好的代码风格，你可以自由调整。 ——
   */
  {
    name: '代码风格 - 命名相关',
    rules: {
      'vue/component-name-in-template-casing': ['error', 'PascalCase'],
      'vue/component-options-name-casing': ['error', 'PascalCase'],
      'vue/component-definition-name-casing': ['error', 'PascalCase'],
      'vue/prop-name-casing': ['error', 'camelCase'],
      'vue/custom-event-name-casing': ['error', 'camelCase'],
      'vue/slot-name-casing': ['error', 'camelCase'],
      'vue/v-on-event-hyphenation': ['error', 'never', { autofix: true }],
      'vue/no-restricted-class': [
        'error',
        /**
         * 仅允许类名中出现数字、字母、下划线，且不允许连续的下划线。
         * （注：建议在简单的组件中，类名只使用一个单词。）
         *
         * 合法的类名例子：
         *   app_wrapper
         *   app_wrapper_active
         *
         * 不合法的类名例子：
         *   app__wrapper-highlight-text
         *   app-wrapper-item
         *   app--wrapper-item
         *   app_wrapper_item__active
         *   app-wrapper-item-active
         *   app__wrapper__item--hover
         */
        String.raw`/^(?![a-zA-Z0-9]+(_[a-zA-Z0-9]+)*$)/`,
      ],
      'vue/block-lang': [
        'error',
        {
          script: {
            lang: ['ts', 'tsx'],
          },
          style: {
            // 目前 Stylelint 只支持将所有 vue 文件的样式都看成 SCSS，所以需强制 .vue 写 SCSS
            lang: 'scss',
          },
        },
      ],
      'vue/enforce-style-attribute': ['error', { allow: ['module'] }],
    },
  },
  {
    name: '代码风格 - Web 安全',
    rules: {
      'vue/no-v-html': 'error',
    },
  },
  {
    name: '代码风格 - 类型安全',
    rules: {
      /** 限制模板字符串里的类型：如果 obj 是个对象，则写 `${obj}` 会报错；但是 `${num}` 没事 */
      '@typescript-eslint/restrict-template-expressions': [
        'error',
        {
          allowAny: false,
          allowBoolean: true,
          allowNever: false,
          allowNullish: true,
          allowNumber: true,
          allowRegExp: false,
        },
      ],
      '@typescript-eslint/no-unnecessary-condition': [
        'error',
        {
          allowConstantLoopConditions: 'only-allowed-literals',
        },
      ],
    },
  },
)
