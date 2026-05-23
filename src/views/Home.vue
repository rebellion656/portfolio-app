<template>
  <div class="home-page">
    <div class="personal0">
      <p>这里是陈文博的个人作品网站：</p>
    </div>

    <div class="personal">
      <div class="avatar">
        <img src="/avatar/avatar1.jpg" alt="头像" />
      </div>
      <h1>欢 迎 ! 我 是 陈 文 博</h1>
      <p class="personal2">
        现在是一名大学生，数字媒体技术专业。
        在校期间我涉猎前端开发、视觉设计、影视剪辑多类创作，攒下不少实战项目作品。
        喜欢把创意想法用技术和设计呈现出来。
      </p>
    </div>

    <div class="cards">
      <h2>精选项目</h2>
      <ProjectCard v-for="p in topProjects" :key="p.id" :project="p" @click="goDetail" />
      <!--:project="p"把每一个项目数据 p 传给卡片组件-->
      <!--@click="goDetail"监听子组件发过来的点击事件一旦卡片被点击 → 执行 goDetail 函数-->
    </div>
  </div>
</template>
<script setup>
import { inject } from 'vue'
import { useRouter } from 'vue-router'
import ProjectCard from '../components/ProjectCard.vue'

const projects = inject('projects')//全局数据把projects拿过来
const router = useRouter()
const topProjects = projects.value.slice(0, 4)

function goDetail(id) {
  router.push({ name: 'ProjectDetail', params: { id } })
}
</script>
<style scoped>
/* 头像样式 */
.avatar {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  /* 圆形头像 */
  overflow: hidden;
  margin-bottom: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 5% 90%;
}

h1 {
  font-size: 42px;
  color: #333;
  margin: 10px 0;
}

.personal0 {
  margin: 0px 20px 20px 20px;
}

h2 {
  text-align: center;
  font-size: 28px;
  margin-bottom: 30px;
  color: #222;
}

.personal {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 15%;
}

.personal2 {
  width: 70%;
  font-size: 16px;
  line-height: 1.7;
  /* 行高 */
  color: #555;
}

.cards {
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>