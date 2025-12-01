<template>
  <div class="p-6 rounded-xl bg-white shadow">
    <svg ></svg>
    <div class="text-xl font-bold">{{ title }}</div>
    <div class="text-gray-600 mt-2">{{ text }}</div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  title: String,
  text: String,
  icon: String
})
</script>