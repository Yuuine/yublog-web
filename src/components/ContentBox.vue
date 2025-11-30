<template>
  <section class="content-box">
    <slot />
  </section>
</template>

<script setup lang="ts">
// 简单的带框容器，后续可扩展 props 或插槽
</script>

<style scoped>
.content-box {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(16,24,40,0.04);
  min-height: 300px;
}
</style>
