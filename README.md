# AI面试题库

基于 Vue 3 + Vite + Ant Design Vue 构建的 AI 模块应用开发高频面试题展示应用。

## 功能特性

- 🎯 按四大模块分类：LLM基础概念、微调与训练、RAG、应用开发
- 💬 聊天式界面展示题目与解析
- 📊 学习进度统计面板
- 🎨 响应式设计，支持移动端

## 技术栈

- **前端框架**: Vue 3.5 (Composition API)
- **构建工具**: Vite 8
- **UI 组件库**: Ant Design Vue 4
- **样式预处理**: Less

## 项目结构

```
ai-interview-questions/
├── src/
│   ├── components/            # 组件目录
│   │   ├── App.vue            # 根组件（状态管理）
│   │   ├── Header.vue         # 顶部导航栏
│   │   ├── CategoryBar.vue    # 分类标签栏
│   │   ├── ChatContainer.vue  # 聊天容器
│   │   ├── WelcomeMessage.vue # 欢迎消息组件
│   │   ├── QuestionItem.vue   # 题目项组件
│   │   ├── AnswerItem.vue     # 答案项组件
│   │   └── StatsDrawer.vue    # 统计面板抽屉
│   ├── data/                  # 面试数据
│   │   └── interview-questions.js
│   ├── plugins/               # 插件配置
│   │   └── antd.js            # Ant Design Vue 按需注册
│   ├── main.js                # 入口文件
│   └── style.css              # 全局样式
├── index.html
├── vite.config.js             # Vite 配置
└── package.json
```

## 脚本命令

| 命令 | 说明 |
|------|------|
| `npm install` | 安装依赖 |
| `npm run dev` | 启动开发服务器（http://localhost:5173） |
| `npm run build` | 构建生产版本 |
| `npm run preview` | 预览生产版本 |

## 组件架构

应用采用 Vue 3 Composition API + 组件拆分架构：

- **App.vue** - 根组件，负责状态管理和数据流
- **Header.vue** - 顶部导航栏，包含 Logo 和进度按钮
- **CategoryBar.vue** - 分类筛选标签栏
- **ChatContainer.vue** - 聊天主容器，管理题目展开/收起状态
- **WelcomeMessage.vue** - 欢迎提示信息
- **QuestionItem.vue** - 题目气泡组件（用户侧）
- **AnswerItem.vue** - 答案展示组件（AI侧），包含关键点、对比表格、架构图等
- **StatsDrawer.vue** - 学习进度统计面板

## 构建优化

- **按需引入**: ant-design-vue 组件通过 `src/plugins/antd.js` 按需注册，大幅减小打包体积
- **代码分割**: 第三方库按类别分离 (vendor-vue, vendor-antd, vendor-common)
- **资源分类**: JS、CSS、图片等资源分别输出到不同目录

## 浏览器支持

推荐使用现代浏览器的最新版本。
