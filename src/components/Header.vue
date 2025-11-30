<template>
  <header class="header-navbar">
    <div class="navbar-logo">
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="18" stroke="#10B981" stroke-width="4"/>
        <path d="M20 10L30 20L20 30L10 20L20 10" fill="#10B981"/>
      </svg>
    </div>
    <nav class="navbar-menu">
      <ul>
        <li v-for="(item, index) in menuItems" :key="index">
          <a :href="item.link">{{ item.label }}</a>
        </li>
      </ul>
    </nav>
    <div class="navbar-login">
      <a href="/login">登录</a>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue';

// 定义响应式菜单项
const menuItems = ref([
  { label: '首页', link: '/' },
  { label: '关于', link: '/about' },
  { label: '联系', link: '/contact' }
]);
</script>

<style scoped>
.header-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 24px;
  background-color: #ffffff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
</style>