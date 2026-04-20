import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  build: {
    rollupOptions: {
      output: {
        // 代码分割 - 将第三方库单独打包
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            // ant-design-vue 单独打包（包含图标等子模块）
            if (id.includes('ant-design-vue') || id.includes('/antd/')) {
              return 'vendor-antd'
            }
            // Vue 核心及相关库单独打包
            if (id.includes('vue') || id.includes('@vue') || id.includes('@vueuse')) {
              return 'vendor-vue'
            }
            // 其他第三方库统一打包
            return 'vendor-common'
          }
        },
        // 优化哈希文件名
        chunkFileNames: 'js/chunks/[name]-[hash].js',
        entryFileNames: 'js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === 'style.css') {
            return 'css/[name]-[hash].css'
          }
          return '[ext]/[name]-[hash].[ext]'
        },
    },
  },
  // 优化预构建
    commonjsOptions: {
      include: [/node_modules/],
    },
    // 设置 chunk 大小警告限制（单位 KB）
    chunkSizeWarningLimit: 1000,
  },
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
      },
    },
    // 将 CSS 单独提取为一个文件
    postcss: {},
  },
})
