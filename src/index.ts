import { h, createApp } from 'vue';
import singleSpaVue from 'single-spa-vue';
import { createPinia } from 'pinia';
import { cssLifecycleFactory } from 'vite-plugin-single-spa/ex';
import App from './App.vue';
import { setShared } from '@/shared/index';
import { centralStorePlugin } from '@/http/centralStore';

// singleSpaVue — адаптер, который оборачивает Vue-приложение
// в интерфейс single-spa (bootstrap / mount / unmount).
//
// createApp — стандартная функция Vue для создания экземпляра приложения.
// appOptions.render — что рендерить (корневой компонент App).
// handleInstance — вызывается после создания app.
//   props.domElement — DOM-элемент контейнера (тот самый
//   <div id="single-spa-application:menu"> из index.html root config-а).
//   Сюда монтируем Vue-приложение.
//   В будущем тут же подключаются router, pinia и другие плагины.
const vueLifecycles = singleSpaVue({
  createApp,
  appOptions: {
    render: () => h(App),
  },
  handleInstance: (app, props) => {
    const { eventBus, centralStore } = props;

    setShared('eventBus', eventBus);

    // Pinia ДО centralStorePlugin: useCentralStore() внутри плагина требует активный Pinia
    const pinia = createPinia();
    app.use(pinia);

    if (centralStore) {
      app.use(centralStorePlugin, {
        store: centralStore.store,
        storeSubscribe: centralStore.storeSubscribe,
        storeGet: centralStore.storeGet,
      });
    }

    app.mount(props.domElement);
  },
});

// cssLifecycleFactory — управление CSS микрофронта.
// При mount() — добавляет <style> в DOM,
// при unmount() — удаляет, чтобы стили не конфликтовали
// с другими микрофронтами.
const cssLc = cssLifecycleFactory('index');

// Экспортируем три lifecycle-хука — именно их получает root config
// при import('http://localhost:9083/src/index.ts').
// Массивы позволяют выполнить несколько действий последовательно:
// сначала CSS, потом Vue.
export const bootstrap = [cssLc.bootstrap, vueLifecycles.bootstrap];
export const mount = [cssLc.mount, vueLifecycles.mount];
export const unmount = [cssLc.unmount, vueLifecycles.unmount];