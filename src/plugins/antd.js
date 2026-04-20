/**
 * ant-design-vue 组件注册插件
 * 按需引入并注册使用的组件，减小打包体积
 */

import { 
  Button, 
  Drawer, 
  Empty, 
  Progress, 
  Row, 
  Col 
} from 'ant-design-vue'

/**
 * 注册所有 ant-design-vue 组件
 * @param {import('vue').App} app - Vue 应用实例
 */
export function setupAntd(app) {
  // 注册按钮组件（包括各种类型和变体）
  app.use(Button)
  
  // 注册抽屉组件
  app.use(Drawer)
  
  // 注册空状态组件
  app.use(Empty)
  
  // 注册进度条组件
  app.use(Progress)
  
  // 注册布局组件
  app.use(Row)
  app.use(Col)
}

export { 
  Button, 
  Drawer, 
  Empty, 
  Progress, 
  Row, 
  Col 
}
