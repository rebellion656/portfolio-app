# 📚 个人作品集网站

这是一个基于 Vue 3 开发的个人作品展示平台，用于展示代码、视频、摄影、设计类项目，并支持项目管理功能。

---

## ✨ 功能说明
- **项目列表页**：按类别展示所有作品卡片
- **项目详情页**：支持图片/视频/设计作品的展示与播放
- **项目管理页**：支持项目的添加、编辑、删除与状态切换
- **路由导航**：实现页面间的跳转与动态路由传参

---

## 🛠️ 技术栈
- 前端框架：Vue 3（Composition API）
- 路由管理：Vue Router 4
- 状态管理：Vue 依赖注入（provide/inject）
- 开发工具：VSCode、Git

---

## 🚀 本地运行步骤

## 运行步骤
1.  安装依赖：
    ```bash
    npm install
    ```
2.  启动开发服务器：
    ```bash
    npm run dev
    ```
3.  打开浏览器访问 `http://localhost:5173` 即可使用。

## 项目结构
portfolio-app/
├── src/
│   ├── components/       # 通用可复用组件
│   │   ├── ProjectCard.vue    # 项目卡片组件
│   │   ├── TagList.vue        # 标签列表组件
│   │   ├── TimelineItem.vue   # 时间轴节点组件
│   │   └── SkillBar.vue       # 技能条组件
│   │   └── ProhectForm.vue       # 编辑项目详细信息组件
│   ├── views/
│   │    ├── About.vue
│   │    ├── Home.vue
│   │    ├── Manage.vue
│   │    ├── NotFound.vue
│   │    ├── ProjectDetail.vue
│   │    ├── ProjectList.vue
│   │    ├── Skills.vue
│   │    └── Timeline.vue
│   ├── router/
│   │    └── index.js（路由文件）
│   ├── data/
│   │    └── projects.js（项目数据文件）
│   ├── App.vue
│   └── main.js
└── package.json

本项目为课程作业，所有图片、视频资源仅用于本地演示，未上传至公共仓库，不影响项目功能的查看与代码的运行。项目页面展示可以看项目展示的视频