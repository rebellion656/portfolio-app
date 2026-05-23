<template>
  <div class="project-detail" v-if="project">
    <h1 class="title">{{ project.title }}</h1>
    <div class="info">
      <p>类型：{{ project.type }}</p>
      <p>{{ project.description }}</p>
      <p>技术栈：{{ project.techStack.join(', ') }}</p>
      <p>状态：{{ project.status }}</p>
    </div>

    <button class="back-btn" @click="goBack">返回</button>


    <!-- 1.代码类：显示封面+GitHub链接 -->
    <div v-if="project.type === 'code'">
      <img :src="project.cover" alt="封面" class="cover1">
      <img v-for="img in project.resource" :src="img" class="code-photo">
      <!-- <img :src="project.cover" alt="" style="max-width: 500px;"> -->
      <p><a :href="project.github" target="_blank" class="github-link">查看源码</a></p>
    </div>

    <!-- 2.视频类：直接播放MP4 -->
    <div v-else-if="project.type === 'video'" class="video-wrap" @contextmenu.prevent>
      <img :src="project.cover" alt="封面" class="cover2">
      <video :src="project.demo" controls class="video" controlslist="nodownload" @contextmenu.prevent></video>
    </div>

    <!-- 3.摄影类：显示原图 -->
    <div v-else-if="project.type === 'photo'" class="photo-list" @contextmenu.prevent>
      <img v-for="(img, index) in project.resource" :key="index" :src="img" alt="摄影图片" class="photo"
        @contextmenu.prevent>
      <!--index = 数组里的第 0、1、2、3... 个-->
    </div>

    <!-- 4.设计类：显示PDF预览/图片 -->
    <div v-else-if="project.type === 'design'" @contextmenu.prevent>
      <img :src="project.cover" alt="封面" class="cover4" @contextmenu.prevent>
      <div class="photo-list" @contextmenu.prevent>
        <img v-for="img in project.resource" :src="img" class="photo" @contextmenu.prevent>
      </div>

      <!-- <embed :src="project.resource" type="application/pdf" class="pdf">-->
    </div>
  </div>
</template>

<script setup>
import { inject, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const getProjectById = inject('getProjectById')
const route = useRoute()
const router = useRouter()

const projectId = computed(() => route.params.id)
const project = computed(() => getProjectById(projectId.value))

function goBack() { router.push('/projects') }
</script>

<style scoped>
.title {
  font-size: 32px;
  color: #222;
  margin-bottom: 20px;
}

/* 信息区域*/
.info {
  color: #555;
  line-height: 1.8;
  margin-bottom: 30px;
  margin-left: 10px;
}

.back-btn {
  padding: 10px 20px;
  background: #a2c8e1;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 20px;
  /* 转为块级元素，独占一行 */
  display: block;
}

/* 封面图 */
.cover1 {
  width: 50%;
  height: auto;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 0;
}

.cover2 {
  width: 20%;
  height: auto;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 0;
}

.cover4 {
  width: 20%;
  height: auto;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.photo-list {
  display: flex;
  gap: 20px;
  /* 图片之间距离 */
  flex-wrap: wrap;
  /* 自动换行 */
  justify-content: center;
  /* align-items: flex-start;顶部对齐，避免高低错位拉扯 */
}

/* 摄影 */
.photo {
  height: 300px;
  /* 统一固定高度 */
  width: auto;
  max-width: 700px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

  object-fit: unset;
  /*
  object-fit: contain;
  /* 完整显示，不裁剪 */
  object-position: center;
  background: #f5f5f5;
  /* 空白处加浅灰背景，更好看 */

}

.video-wrap {
  display: flex;
  align-items: center;
  gap: 30px;
  padding: 20px;
}

/* 视频 */
.video {
  width: 60%;
  margin: 30px;
  border-radius: 10px;
}

/* 源码链接 */
.github-link {
  display: inline-block;
  margin-top: 12px;
  padding: 8px 16px;
  background: #a2c8e1;
  color: white;
  border: none;
  border-radius: 6px;
  text-decoration: none;
  font-size: 14px;
}
</style>