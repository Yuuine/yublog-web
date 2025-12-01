import {createRouter, createWebHistory} from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: HomeView
    },
    {
        path: '/tutorials',
        name: 'Tutorials',
        component: () => import('@/views/TutorialsView.vue')
    },
    {
        path: '/rag',
        name: 'RAG',
        component: () => import('@/views/RAGView.vue')
    },
    // 其他页面按需添加
]

const router = createRouter({
    history: createWebHistory(),
    scrollBehavior() {
        return {top: 0}
    },
    routes,
})

export default router