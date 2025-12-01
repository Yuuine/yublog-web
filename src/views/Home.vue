<template>
  <div class="px-6">
    <div
        class="max-w-4xl mx-auto text-center transition-all duration-1000 ease-out"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
    >
      <h1 class="logo-text text-7xl sm:text-8xl md:text-9xl font-bold mb-6 tracking-tight text-gray-900">
        <span class="text-brand">Y</span>uuine
      </h1>

      <p class="text-xl md:text-2xl text-gray-500 font-light tracking-wider mb-12">
        Code, Write, Grow.
      </p>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-3xl mx-auto">
        <FeatureCard title="代码" text="分享编程技巧与开发经验" icon="code" />
        <FeatureCard title="写作" text="记录思考与学习心得" icon="write" />
        <FeatureCard title="成长" text="持续学习与个人发展" icon="grow" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import FeatureCard from '@/components/FeatureCard.vue'

const loaded = ref(false)
onMounted(() => {
  setTimeout(() => (loaded.value = true), 120)
})
</script>

<style scoped>
.text-brand {
  color: #3b82f6;
}
</style>