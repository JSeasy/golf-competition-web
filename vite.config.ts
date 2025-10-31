// vite.config.ts 或 vite.config.js

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  // 将加载的环境变量包装成一个对象
  const viteEnv: any = Object.keys(env).reduce((prev, key) => {
    prev[key] = env[key];
    return prev;
  }, {});
  console.log(viteEnv.VITE_API_URL, 'viteEnv.VITE_API_URLviteEnv.VITE_API_URL')

  return {
    plugins: [
      react(), // React 插件
    ],
    // base: '/golf_match/',
    base: './',
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'), // 设置别名，方便引用
      },
    },
    // 添加 Less 配置
    css: {
      preprocessorOptions: {
        less: {
          javascriptEnabled: true,
        },
      },
    },
    server: {
      host: '127.0.0.1', // 服务器地址
      port: viteEnv.VITE_PORT, // 使用环境变量设置端口
      open: viteEnv.VITE_OPEN, // 是否自动打开浏览器
      proxy: {
        '/api': {
          target: viteEnv.VITE_API_URL, // 使用环境变量设置代理目标
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
    build: {
      outDir: 'golf_match', // 打包输出目录
      minify: 'esbuild', // 使用 esbuild 进行代码压缩
      rollupOptions: {
        output: {
          chunkFileNames: 'assets/js/[name]-[hash].js',
          entryFileNames: 'static/js/[name]-[hash].js',
          assetFileNames: 'static/[ext]/[name]-[hash].[ext]',
        },
      },
    },
  };
});
