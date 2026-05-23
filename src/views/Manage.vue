<template>
  <div class="manage-page">
    <h2>项目管理</h2>

    <!-- 添加项目按钮 -->
    <button class="add-btn" @click="openAddModal">+ 添加新项目</button>

    <!-- 项目表格 -->
    <table class="project-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>类别</th>
          <th>标题</th>
          <th>状态</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="project in projects" :key="project.id">
          <td>{{ project.id }}</td>
          <td>{{ typeText[project.type] }}</td>
          <td>{{ project.title }}</td>
          <td>
            <!-- 状态切换按钮 -->
            <button @click="toggleStatus(project.id)" :class="['status-btn', project.status]">
              {{ project.status === 'ongoing' ? '进行中' : '已完成' }}
            </button>
          </td>
          <td>
            <button class="edit-btn" @click="openEditModal(project)">编辑</button>
            <button class="del-btn" @click="handleDelete(project.id)">删除</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- 插入弹窗表单组件 -->
    <ProjectForm :show="showModal" :project="currentProject" @close="showModal = false" @success="handleSuccess" />
  </div>
</template>

<script setup>
import { ref, inject } from 'vue'
import ProjectForm from '../components/ProjectForm.vue'

// 注入全局数据与方法
const projects = inject('projects')
const updateProject = inject('updateProject')
const deleteProject = inject('deleteProject')

// 类型文字映射
const typeText = {
  code: '代码',
  video: '视频',
  photo: '摄影',
  design: '设计'
}

// 弹窗控制
const showModal = ref(false)
const currentProject = ref(null) // 编辑时的项目

// 打开添加弹窗
function openAddModal() {
  currentProject.value = null
  showModal.value = true
}

// 打开编辑弹窗
function openEditModal(project) {
  currentProject.value = project
  showModal.value = true
}

// 状态切换
function toggleStatus(id) {
  const p = projects.value.find(x => x.id === id)
  if (!p) return
  updateProject(id, {
    status: p.status === 'ongoing' ? 'completed' : 'ongoing'
  })
}
//返回项目列表
import { useRouter } from 'vue-router'
const router = useRouter()
function handleSuccess() {
  showModal.value = false
  router.push('/projects')
}
// 删除项目
function handleDelete(id) {
  if (confirm('确定要删除这个项目吗？')) {
    deleteProject(id)
  }
}
</script>

<style scoped>
.manage-page {
  max-width: 1200px;
  margin: 30px auto;
  padding: 0 20px;
}

.add-btn {
  background: #a5c7de;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  margin-bottom: 20px;
  cursor: pointer;
}

.project-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px #0001;
}

th,
td {
  padding: 12px 15px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

th {
  background: #f5f5f5;
}

.status-btn {
  border: none;
  padding: 4px 10px;
  border-radius: 4px;
  color: white;
  font-size: 12px;
}

.status-btn.ongoing {
  background: #ff9f43;
}

.status-btn.completed {
  background: #42b983;
}

.edit-btn {
  background: #6dadfa;
  color: white;
  border: none;
  padding: 4px 10px;
  border-radius: 4px;
  margin-right: 6px;
}

.del-btn {
  background: #fe8888;
  color: white;
  border: none;
  padding: 4px 10px;
  border-radius: 4px;
}
</style>