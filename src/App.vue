<script setup>

//
import { useRouter } from 'vue-router'
const router = useRouter()

import { projects } from './data/projects.js'

// TODO: 实现以下函数
function addProject(project) {
  // 添加项⽬
  project.id = Date.now()   //当前时间戳（毫秒数），一个永远不会重复的数字，用来当 id
  projects.value.push(project) //把作品放进总数组
  router.push('/projects') //跳回所有作品列表
}
function updateProject(id, updates) {
  // 更新项⽬
  const idx = projects.value.findIndex(x => x.id === id)
  if (idx > -1) projects.value[idx] = { ...projects.value[idx], ...updates }
}
function deleteProject(id) {
  // 删除项⽬
  projects.value = projects.value.filter(x => x.id !== id)
}
function getProjectById(id) {
  // 根据ID获取项⽬
  return projects.value.find(x => x.id == id)
}
function filterProjects(status, tag) {
  // 筛选项⽬
  return projects.value.filter(p => {
    return (status === 'all' || p.status === status) &&
      (!tag || p.tags.includes(tag))
  })
}
// 全局共享把数据和方法，provide
import { provide } from 'vue'
provide('projects', projects)
provide('addProject', addProject)
provide('updateProject', updateProject)
provide('deleteProject', deleteProject)
provide('getProjectById', getProjectById)
provide('filterProjects', filterProjects)

</script>

<template>
  <div>
    <!-- 导航栏 -->
    <nav>
      <span class="nav-text">Wenbo Chen</span>
      <div class="nav-links">
        <router-link to="/" active-class="active">首页</router-link>
        <router-link to="/projects" active-class="active">项目</router-link>
        <router-link to="/skills" active-class="active">技能</router-link>
        <router-link to="/timeline" active-class="active">历程</router-link>
        <router-link to="/about" active-class="active">关于</router-link>
        <!-- <router-link to="/manage" active-class="active">管理</router-link> -->
      </div>
    </nav>

    <!-- 路由过渡 -->
    <transition name="fade" mode="out-in">
      <router-view />
    </transition>
  </div>
</template>
<style scoped>
nav {
  background-color: #a5c7de;
  padding: 16px 5%;
  display: flex;
  /* 横向排列 */
  gap: 25px;
  /* 按钮之间的间距 */
  justify-content: space-between;
  /* 核心：左右自动分开 */
  align-items: center;
  /* 垂直居中 */
  border-radius: 12px;
}

.nav-text {
  /*字体可以后面设计一下*/

  font-size: 26px;
  color: #fff;
  font-weight: bold;
  /*font-weight是什么意思 */
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 28px;
  /* 导航之间间距 */
  align-items: center;
}

.nav-links a {
  color: #fff;
  font-size: 16px;
  text-decoration: none;
  /* 去掉下划线 */
}

.nav-links a.active {
  color: rgb(220, 218, 140);
  font-size: 20px;
  font-weight: bold;
  text-decoration: none;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}
</style>