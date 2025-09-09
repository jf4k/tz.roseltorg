import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tsconfigPaths from 'vite-tsconfig-paths';
import checker from 'vite-plugin-checker';
import unocss from 'unocss/vite';

//// @ts-expect-error See https://github.com/gxmari007/vite-plugin-eslint/issues/79
// import eslintPlugin from 'vite-plugin-eslint'

// https://vite.dev/config/
export default defineConfig({
  publicDir: 'public',
  plugins: [
    react(),
    tsconfigPaths(),
    unocss({
      configFile: './uno.config.ts',
    }),
    // eslintPlugin({
    //   cache: false,
    //   include: ['src/**/*.ts', 'src/**/*.tsx', 'src/**/*.js', 'src/**/*.jsx'],
    //   exclude: ['node_modules']
    // }),
    checker({ typescript: { tsconfigPath: './tsconfig.app.json' } }),
  ],
  server: {
    host: '0.0.0.0',
    port: 5173,
    open: true,
  },
  build: {
    assetsDir: 'static',
    outDir: 'build', // Папка для сборки
    rollupOptions: {
      output: {
        manualChunks: {
          antd: ['antd', '@ant-design/x'],
          react: ['react', 'react-dom'],
          docx: ['docx'],
          utils: ['axios', 'clsx', 'uuid'],
          state: ['valtio', 'zustand'],
        }
      },
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
      },
    },
    modules: {
      generateScopedName: '[local]_[hash:base64:1]',
    },
    devSourcemap: true,
  },
});
