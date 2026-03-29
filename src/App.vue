<script setup lang="ts">
import { getShared } from '@/shared/index';
import { useCentralStore } from '@/http/centralStore';

const eventBus = getShared('eventBus');

/** CentralStore из root: общий счётчик demo.counter (base покажет то же число) */
const central = useCentralStore();

function incrementDemoCounter() {
  const current = (central.getPath('demo.counter') as number) ?? 0;
  central.setPath('demo.counter', current + 1);
}

/**
 * При клике на ссылку — не переходим по href (preventDefault),
 * а отправляем событие 'navigate' через eventBus.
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
    <button type="button" class="menu__counter" @click="incrementDemoCounter">
      +1 в CentralStore (demo.counter)
    </button>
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

.menu__counter {
  margin-left: auto;
  padding: 6px 12px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
  font-size: 12px;
  cursor: pointer;
}

.menu__counter:hover {
  background: rgba(255, 255, 255, 0.25);
}
</style>