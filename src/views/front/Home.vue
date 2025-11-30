<template>
  <div class="home-page">
    <Header />

    <main class="page-main">
      <div class="main-content">
        <ContentBox>
          <h1>Welcome to the Home Page</h1>
          <p>这是主页内容的框，后续可在此扩展组件或数据展示。</p>
        </ContentBox>
      </div>

      <aside class="right-sidebar">
        <!-- 右侧侧边栏（预留） -->
      </aside>
    </main>

    <footer class="page-footer">
      <!-- 页脚（预留） -->
    </footer>
  </div>
</template>

<script setup lang="ts">
import Header from '@/components/Header.vue'
import ContentBox from '@/components/ContentBox.vue'
</script>

<style scoped>
.home-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--bg, #f7fafc);
}

/* 主区域：两列布局，左侧主内容，右侧预留侧边栏 */
.page-main {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 20px;
  width: 100%;
  max-width: 1200px;
  margin: 24px auto;
  padding: 0 16px;
  box-sizing: border-box;
  flex: 1;
}

/* 主内容放置 ContentBox */
.main-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 侧边栏占位样式 */
.right-sidebar {
  background: transparent;
  border-left: 1px dashed rgba(0,0,0,0.06);
  padding-left: 16px;
  min-height: 300px;
}

/* 页脚占位 */
.page-footer {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  font-size: 13px;
  border-top: 1px solid rgba(0,0,0,0.04);
}

/* 简单响应：窄屏改为单列（保留侧边栏下移） */
@media (max-width: 900px) {
  .page-main {
    grid-template-columns: 1fr;
  }
  .right-sidebar {
    border-left: none;
    border-top: 1px dashed rgba(0,0,0,0.06);
    padding-left: 0;
    padding-top: 12px;
  }
}
</style>