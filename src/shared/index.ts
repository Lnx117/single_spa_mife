/**
 * Хранилище для зависимостей, переданных из root config.
 *
 * Проблема: root config передаёт eventBus через customProps в mount(props).
 * Но Vue-компоненты внутри микрофронта не имеют доступа к props —
 * они просто .vue файлы, которые ничего не знают про single-spa.
 *
 * Решение: при mount() сохраняем eventBus сюда,
 * а компоненты берут его через getShared('eventBus').
 *
 * В B2B проекте этот же паттерн называется "dynamicExport" —
 * файл B2B/frontend/menu/src/dynamicExport/index.ts делает то же самое.
 */
const shared: Record<string, any> = {};

/** Сохранить зависимость (вызывается в index.ts при mount) */
export const setShared = (key: string, value: any) => {
  shared[key] = value;
};

/** Получить зависимость (вызывается в компонентах/сторах) */
export const getShared = (key: string) => {
  return shared[key];
};