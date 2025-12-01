<template>
  <main class="min-h-screen flex flex-col items-center pt-16 px-6">
    <div class="flex-grow flex items-center justify-center w-full">
      <div class="text-center max-w-4xl mx-auto opacity-0 translate-y-8 transition-all duration-1000 ease-out"
           :class="{ 'opacity-100 translate-y-0': loaded }">
        <h1 class="logo-text text-7xl sm:text-8xl md:text-9xl font-bold text-gray-900 mb-6 tracking-tight">
          <span class="text-brand">Y</span>uuine
        </h1>
        <p class="text-xl md:text-2xl text-gray-500 font-light tracking-wider mb-12">
          Code, Write, Grow.
        </p>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-3xl mx-auto">
          <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <svg class="w-6 h-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-800 mb-2">代码</h3>
            <p class="text-gray-600">分享编程技巧与开发经验</p>
          </div>

          <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <svg class="w-6 h-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-800 mb-2">写作</h3>
            <p class="text-gray-600">记录思考与学习心得</p>
          </div>

          <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <svg class="w-6 h-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-800 mb-2">成长</h3>
            <p class="text-gray-600">持续学习与个人发展</p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import {ref, onMounted} from 'vue'

const loaded = ref(false)
onMounted(() => {
  setTimeout(() => loaded.value = true, 100)
})
</script>