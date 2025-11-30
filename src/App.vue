<template>
  <div id="app">
    <Suspense>
      <template #default>
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component"/>
          </transition>
        </router-view>
      </template>
      <template #fallback>
        <div class="page-loading">加载中…</div>
      </template>
    </Suspense>
  </div>
</template>

<script setup lang="ts">
// 可在此处添加全局逻辑（例如：路由监听、权限注入、全局状态初始化等）
</script>

<style>
:root {
  --bg: #f9fafb;
  --text: #1f2937;
  --muted: #6b7280;
}

html, body, #app {
  height: 100%;
  margin: 0;
}

body {
  font-family: system-ui, \-apple\-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: var(--text);
  background: var(--bg);
}

/* 页面切换过渡 */
.fade-enter-active, .fade-leave-active {
  transition: opacity 220ms ease, transform 220ms ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

/* Suspense 回退样式 */
.page-loading {
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--muted);
  font-size: 14px;
}

/* 确保子视图占满高度，便于布局居中 */
#app > * {
  min-height: 100vh;
}
</style>