<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-gray-50/95 backdrop-blur-sm shadow-sm border-b border-gray-200">
    <div class="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
      <!-- Logo -->
      <router-link to="/" class="flex items-center space-x-2 text-2xl font-bold hover-effect transition-all">
        <span class="logo-nav">Yuuine</span>
      </router-link>

      <!-- 桌面导航 -->
      <div class="hidden md:flex items-center space-x-10">
        <router-link
            to="/"
            :class="['text-lg font-medium transition-all hover-effect', $route.path === '/' ? 'nav-active' : '']"
        >
          首页
        </router-link>
        <router-link to="/tutorials" class="text-lg font-medium transition-all hover-effect">
          教程
        </router-link>
        <router-link to="/rag" class="text-lg font-medium transition-all hover-effect">
          RAG
        </router-link>
      </div>

      <!-- 登录按钮 -->
      <div class="flex items-center">
        <a href="/login"
           class="px-5 py-2 border border-gray-300 rounded-lg font-medium hover-effect hover:bg-gray-100 transition-all">
          登录
        </a>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import {useRoute} from 'vue-router'

const $route = useRoute()
</script>