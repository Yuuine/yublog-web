//创建一个路由器，并暴露出去

//第一步，引入crateRouter
import {createRouter, createWebHistory} from "vue-router";
//引入可能要呈现的组件
import Home from "@/views/front/Home.vue";

//第二部，创建路由器
const router = createRouter({
    //配置路由规则
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            component: Home
        }
    ]
})

//第三步，暴露路由器
export default router;