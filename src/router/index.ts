//创建一个路由器，并暴露出去

//第一步，引入crateRouter
import {createRouter, createWebHistory} from "vue-router";
//引入可能要呈现的组件
import Home from "@/views/Home.vue";
import Rag from "@/views/Rag.vue";
import Login from "@/views/Login.vue";
import Tutorials from "@/views/Tutorials.vue";

//第二部，创建路由器
const router = createRouter({
    //配置路由规则
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            component: Home
        },
        {
            path: "/tutorials",
            component: Tutorials
        },
        {
            path: "/rag",
            component: Rag
        },
        {
            path: "/login",
            component: Login
        }
    ]
})

//第三步，暴露路由器
export default router;