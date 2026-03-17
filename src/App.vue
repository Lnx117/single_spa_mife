<script setup lang="ts">
import { getShared } from '@/shared/index';

// Получаем eventBus, который был сохранён в shared при mount()
const eventBus = getShared('eventBus');

/**
 * При клике на ссылку — не переходим по href (preventDefault),
 * а отправляем событие 'navigate' через eventBus.
 * Все, кто подписан на 'navigate', получат путь.
 */
function navigate(event: Event, path: string) {
  event.preventDefault();
  eventBus.emit('navigate', path);
}
</script>

<template>
  <div class="menu">
    <a href="/" @click="navigate($event, '/')">Главная</a>
    <a href="/about" @click="navigate($event, '/about')">О нас</a>
    <a href="/contacts" @click="navigate($event, '/contacts')">Контакты</a>
  </div>
</template>

<style scoped>
.menu {
  display: flex;
  gap: 16px;
  padding: 12px 24px;
  background: #124E91;
}

.menu a {
  color: #fff;
  text-decoration: none;
  font-family: sans-serif;
  font-size: 14px;
}

.menu a:hover {
  text-decoration: underline;
}
</style>