// //创建一个路由器，并暴露出去
//
// //第一步，引入crateRouter
// import {createRouter, createWebHistory} from "vue-router";
// //引入可能要呈现的组件
// import Home from "@/views/Home.vue";
// import Rag from "@/views/Rag.vue";
// import Login from "@/views/Login.vue";
// import Tutorials from "@/views/Tutorials.vue";
// import HomeView from '@/views/HomeView.vue'
//
// //第二部，创建路由器
// const router = createRouter({
//     //配置路由规则
//     history: createWebHistory(),
//     routes: [
//         { path: '/', name: 'Home', component: HomeView },
//         { path: '/tutorials', name: 'Tutorials', component: () => import('@/views/TutorialsView.vue') },
//         { path: '/rag', name: 'RAG', component: () => import('@/views/RAGView.vue') },
//         // 其他页面按需添加
//         // {
//         //     path: "/",
//         //     component: Home
//         // },
//         // {
//         //     path: "/tutorials",
//         //     component: Tutorials
//         // },
//         // {
//         //     path: "/rag",
//         //     component: Rag
//         // },
//         // {
//         //     path: "/login",
//         //     component: Login
//         // }
//     ]
//
//     const router = createRouter({
//         history: createWebHistory(),
//         scrollBehavior() {
//             return { top: 0 }
//         },
//         routes,
// })
//
// //第三步，暴露路由器
// export default router;

import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const routes = [
    { path: '/', name: 'Home', component: HomeView },
    { path: '/tutorials', name: 'Tutorials', component: () => import('@/views/TutorialsView.vue') },
    { path: '/rag', name: 'RAG', component: () => import('@/views/RAGView.vue') },
    // 其他页面按需添加
]

const router = createRouter({
    history: createWebHistory(),
    scrollBehavior() {
        return { top: 0 }
    },
    routes,
})

export default router