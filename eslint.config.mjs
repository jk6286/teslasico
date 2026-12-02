import { defineConfig, globalIgnores } from 'eslint/config';
import js from '@eslint/js';
import pluginVue from 'eslint-plugin-vue';
import globals from 'globals';

export default defineConfig([
  globalIgnores(['dist/**', 'dist-ssr/**', 'coverage/**']),
  // pluginVue.configs['flat/essential'], // Lv1
  pluginVue.configs['flat/strongly-recommended'], // Lv2
  // pluginVue.configs['flat/recommended'], // Lv3
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      globals: {
        ...globals.browser,
        ...globals.node
      }
    },
    rules: {
      'object-curly-spacing': ['error', 'always'], // 객체 중괄호 안에 여백 여부
      'quotes': ['error', 'single'], // 홑따옴표(single)|쌍따옴표(double)|백틱(backticks)을 쓸 것인지
      'semi': ['error', 'always'], // 명령어 끝에 세미콜론 여부 (always|never)
      'indent': ['error', 2],
      'vue/html-self-closing': ['error', {
        html: {
          void: 'always', // img, input, br 태그 등과 같이 닫는 태그가 없는 태그들의 셀프 / 여부
          normal: 'never', // void element를 제외한 나머지 태그들의 셀프 / 여부
          component: 'always' // 컴포넌트 태그의 셀프 / 여부
        },
        svg: 'always', // svg 태그의 셀프 / 여부
        math: 'always' // math 태그들의 셀프 / 여부
      }],
      'vue/html-closing-bracket-newline': ['error', {
        singleline: 'never', // 태그가 싱글 라인일 경우 닫는 부호 > 를 다음 라인으로 내릴 것인지
        multiline: 'always' // 태그가 멀티 라인일 경우 닫는 부호 > 를 다음 라인으로 내릴 것인지
      }],
      'vue/singleline-html-element-content-newline': 'off' // 짧은 태그 내용을 한 줄에 써도 허용
    }
  }
]);
