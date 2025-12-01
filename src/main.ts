//引入createApp函数用于创建Vue应用实例
import {createApp} from 'vue'
//引入根组件App
import App from './App.vue'
//引入路由器
import router from './router'
//引入Element Plus组件库
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import './styles/home.css'

//创建应用实例
const app = createApp(App)
//注册路由器
app.use(router)
app.use(ElementPlus)
//挂载应用实例
app.mount('#app')
