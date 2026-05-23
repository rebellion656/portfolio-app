<template>
  <div class="project-page">
    <!--下拉框和 status 双向绑定-->
    <div class="filter-bar">
      <select v-model="status" @change="filter">
        <option value="all">全部</option>
        <option value="completed">已完成</option>
        <option value="ongoing">进行中</option>
      </select>

      <TagList :tags="allTags" selectable :selectedTag="tag" @select="setTag" />
      <!--:tags="allTags" 把所有的标签数据传给TagList.vue--->
    </div>
    <div class="cards">
      <ProjectCard v-for="p in list" :key="p.id" :project="p" @click="goDetail" />
    </div>
    <div class="fixed-buttons">
      <button class="btn" @click="showAll">显示全部</button>
      <button class="btn" @click="goManage">管理项目</button>
    </div>
  </div>
</template>
<script setup>
import { ref, inject, computed } from 'vue'
import { useRouter } from 'vue-router'
import ProjectCard from '../components/ProjectCard.vue'
import TagList from '../components/TagList.vue'

const filterProjects = inject('filterProjects')
const projects = inject('projects')
const router = useRouter()

//筛选状态全部/已完成/进行中
const status = ref('all')
//保存当前选中的标签
const tag = ref('')
const allTags = [...new Set(projects.value.flatMap(p => p.tags))]//把所有项目里的标签拿出来

//自动筛选项目
const list = computed(() => filterProjects(status.value, tag.value))

function filter() {

}

//setTag把当前选中的标签存起来
function setTag(t) { tag.value = t }
function goDetail(id) {
  router.push(`/projects/${id}`)
}
// 显示全部项目：重置筛选条件
function showAll() {
  status.value = 'all'
  tag.value = ''
}

// 跳转到管理页面
function goManage() {
  router.push('/manage')
}

</script>
<style scoped>
.project-page {
  display: flex;
  /* 开启弹性布局 */
  flex-direction: column;
  /* 垂直排列 */
  align-items: center;
  padding: 30px 20px;
  /* 上下内边距 左右留白 */
}

.filter-bar {
  display: flex;
  gap: 16px;
  /* 下拉框和标签之间的距离 */
  align-items: center;
  /* 垂直居中对齐 */
  margin-bottom: 30px;
  /* 筛选栏和卡片之间的间距 */
  flex-wrap: wrap;
  /* 小屏幕自动换行 */
}

select {
  padding: 8px 12px;
  /* 内边距 变大好点击 */
  border: 1px solid #ddd;
  border-radius: 8px;
  /* 圆角 */
  font-size: 14px;
  outline: none;
  cursor: pointer;
}

.cards {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.fixed-buttons {
  position: fixed;
  right: 20px;
  bottom: 30px;
  display: flex;
  flex-direction: column;
  /* 竖着排列 */
  gap: 10px;
  /* 按钮之间的间距 */
}

.btn {
  padding: 10px 16px;
  border: none;
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: #9fc8e3;
  color: white;
  cursor: pointer;
  font-size: 14px;
}

.btn:hover {
  background: #659fc5;
}
</style>