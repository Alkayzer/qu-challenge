import pluginVue from 'eslint-plugin-vue';
import tseslint from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import accessibility from 'eslint-plugin-vuejs-accessibility';
import vueParser from 'vue-eslint-parser';

export default [
  {
    files: ['**/*.{ts,vue}'],
    ignores: ['dist', 'node_modules'],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tsParser,
        ecmaVersion: 'latest',
        sourceType: 'module',
        extraFileExtensions: ['.vue'],
      },
    },
    plugins: {
      vue: pluginVue,
      '@typescript-eslint': tseslint,
      'vuejs-accessibility': accessibility,
    },
    rules: {
      'vue/multi-word-component-names': 'off',
    },
  },
]; 