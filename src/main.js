import { createApp } from 'vue'
// 引入 ant-design-vue 组件注册插件
import { setupAntd } from './plugins/antd'
import App from './App.vue'

const app = createApp(App)

// 注册 ant-design-vue 组件
setupAntd(app)

app.mount('#app')
