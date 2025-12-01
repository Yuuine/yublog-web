<template>
  <div class="min-h-screen flex flex-col">
    <NavBar/>

    <div class="flex-1 pt-16">
      <router-view/>
    </div>

    <FooterBar/>
  </div>
</template>

<script setup lang="ts">
import NavBar from './components/NavBar.vue'
import FooterBar from './components/FooterBar.vue'
</script>