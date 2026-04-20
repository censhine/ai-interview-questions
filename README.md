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
│   ├── components/        # 组件目录
│   ├── data/              # 面试数据
│   │   └── interview-questions.js
│   ├── plugins/           # 插件配置
│   │   └── antd.js        # Ant Design Vue 按需注册
│   ├── App.vue            # 根组件
│   └── main.js            # 入口文件
├── index.html
├── vite.config.js         # Vite 配置
└── package.json
```

## 脚本命令

| 命令 | 说明 |
|------|------|
| `npm install` | 安装依赖 |
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run preview` | 预览生产版本 |

## 构建优化

- **按需引入**: ant-design-vue 组件通过 `src/plugins/antd.js` 按需注册，大幅减小打包体积
- **代码分割**: 第三方库按类别分离 (vendor-vue, vendor-antd, vendor-common)
- **资源分类**: JS、CSS、图片等资源分别输出到不同目录

## 浏览器支持

推荐使用现代浏览器的最新版本。
