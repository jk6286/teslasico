import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// https://vitejs.dev/config/
export default defineConfig(() => {
  return {
    plugins: [vue()],
    resolve: {
      alias: [
        { find: '@', replacement: '/src' },
        // highcharts-vue(UMD)의 require('vue')가 템플릿 컴파일러 포함 빌드를 끌어오지 않도록 런타임 빌드로 고정
        { find: /^vue$/, replacement: 'vue/dist/vue.runtime.esm-bundler.js' }
      ]
    },
    build: {
      assetsInlineLimit: 0,
      rolldownOptions: {
        output: {
          entryFileNames: 'assets/main.js',
          chunkFileNames: 'assets/chunk.js',
          assetFileNames: (assetInfo) => {
            const cssOrScssRegex = /\.(css|scss)$/i;
  
            if (cssOrScssRegex.test(assetInfo.name)) {
              return 'assets/main.[ext]';
            }
  
            return 'assets/[name].[ext]';
          },
          // assetFileNames: 'assets/[name].[ext]'
        }
      }
    },
    dev: {
      sourcemap: { css: true }
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@import "@/assets/scss/utility";', // utility.scss 파일을 전역으로 import
        },
      },
    },
    server: {
      port: 8080,
      host: true
    },
    preview: {
      port: 9090,
    },
  };
});
