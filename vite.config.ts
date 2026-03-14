import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'node:path';
import vitePluginSingleSpa from 'vite-plugin-single-spa';

export default defineConfig({
  plugins: [
    // Обработка .vue файлов
    vue(),

    // type: 'mife' — этот проект является микрофронтендом,
    //   т.е. экспортирует lifecycle-хуки (bootstrap/mount/unmount)
    //   для загрузки root config-ом.
    // serverPort — порт dev-сервера, должен совпадать с URL в .env root config-а.
    // spaEntryPoints — файл, который экспортирует lifecycle-хуки.
    //   Именно этот файл root config импортирует через import().
    // cssStrategy: 'singleMife' — CSS этого микрофронта добавляется в DOM
    //   при mount() и удаляется при unmount(), чтобы не конфликтовать
    //   со стилями других микрофронтов.
    vitePluginSingleSpa({
      type: 'mife',
      serverPort: 9083,
      spaEntryPoints: 'src/index.ts',
      cssStrategy: 'singleMife',
    }),
  ],
  server: {
    port: 9083,
    // CORS обязателен: root config на :9080 делает import() с :9083,
    // без CORS браузер заблокирует запрос.
    cors: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
});