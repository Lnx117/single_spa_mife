<template>
    <!-- Простое меню для проверки что микрофронт работает -->
    <div class="menu">
      <a href="/">Главная</a>
      <a href="/about">О нас</a>
      <a href="/contacts">Контакты</a>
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