<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm shadow-sm border-b border-gray-100">
    <div class="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
      <!-- Logo -->
      <RouterLink to="/" class="flex items-center space-x-2 text-2xl font-bold text-gray-800 hover:text-brand">
        <span class="logo-nav text-brand">Yuuine</span>
      </RouterLink>

      <!-- Desktop nav -->
      <div class="hidden md:flex items-center space-x-10">
        <RouterLink to="/" class="text-lg font-medium" :class="linkClass('/')">
          首页
        </RouterLink>

        <RouterLink to="/tutorials" class="text-lg font-medium" :class="linkClass('/tutorials')">
          教程
        </RouterLink>

        <RouterLink to="/rag" class="text-lg font-medium" :class="linkClass('/rag')">
          RAG
        </RouterLink>
      </div>

      <!-- Login -->
      <div>
        <button v-if="!loggedIn" @click="goLogin"
                class="px-5 py-2 border border-brand text-brand rounded-lg font-medium hover:bg-brand hover:text-white">
          登录
        </button>

        <div v-else class="relative">
          <button @click="dropdown = !dropdown"
                  class="w-9 h-9 rounded-full bg-brand/10 flex items-center justify-center text-brand font-semibold text-lg ring-2 ring-brand/20">
            Y
          </button>

          <div v-if="dropdown"
               class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2">
            <RouterLink to="/dashboard" class="block px-4 py-2 hover:bg-gray-50">
              个人中心
            </RouterLink>

            <hr class="my-1 border-gray-100"/>

            <button @click="logout" class="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50">
              退出登录
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile -->
      <div class="md:hidden" @click.stop>
        <button @click="mobileMenuOpen = !mobileMenuOpen" class="p-2 rounded-md text-gray-600 hover:text-brand">
          <svg class="w-6 h-6" fill="none" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>

        <div v-if="mobileMenuOpen"
             class="absolute top-16 left-0 right-0 bg-white shadow-lg border-b border-gray-100 py-4 px-6">
          <RouterLink to="/" class="block py-2 text-lg" :class="linkClass('/')">首页</RouterLink>
          <RouterLink to="/tutorials" class="block py-2 text-lg" :class="linkClass('/tutorials')">教程</RouterLink>
          <RouterLink to="/rag" class="block py-2 text-lg" :class="linkClass('/rag')">RAG</RouterLink>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import {ref} from 'vue'
import {useRouter, useRoute, RouterLink} from 'vue-router'

const router = useRouter()
const route = useRoute()

const loggedIn = ref(false)
const dropdown = ref(false)
const mobileMenuOpen = ref(false)

function goLogin() {
  router.push('/login')
}

function logout() {
  loggedIn.value = false
  dropdown.value = false
}

function linkClass(path: string) {
  const active = route.path === path
  return active
      ? 'text-brand relative after:absolute after:bottom-[-6px] after:left-0 after:w-full after:h-0.5 after:bg-brand'
      : 'text-gray-600 hover:text-brand'
}
</script>

<style scoped>
.text-brand {
  color: #3b82f6
}

.border-brand {
  border-color: #3b82f6;
}
</style>