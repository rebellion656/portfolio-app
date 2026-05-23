<script setup>
const emit = defineEmits(['click'])

defineProps(['project'])//需要从父组件得到项目数据
</script>

<!--卡片模板-->
<template>

  <!--@click="emit('click', project.id)告诉父组件：哪个项目被点了，带的 ID 是 xxx-->
  <div class="card" @click="emit('click', project.id)">
    <!-- 左边：图片 -->
    <div class="card-image">
      <img :src="project.cover" alt="封面" />
    </div>

    <!-- 右边：文字介绍 -->
    <div class="card-content">
      <h3>{{ project.title }}</h3>
      <p>{{ project.description.slice(0, 60) }}...</p>
      <div class="tags1">
        <span class="type" :class="project.type">{{ project.type }}</span>
        <span :class="project.status">{{ project.status }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  width: 60%;
  display: flex;
  align-items: center;
  border: 1px solid #eee;
  border-radius: 12px;
  /* 圆角*/
  overflow: hidden;
  /* 超出容器范围的内容，直接隐藏不显示*/

  /* background: #94a7e1;*/
  margin: 20px;
  padding: 20px;
  /*  text-align: right;*/
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  /* 阴影（可选）*/
  cursor: pointer;
}

.card-image {
  width: 20%;
  /* 图片宽度 */
  height: 140px;
  flex-shrink: 0;
  /* 防止图片被压缩 */
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* 图片不变形 */
}

.card-content {
  color: #555;
  padding: 16px;
  flex: 1;
  /* 占满剩余空间 */
}

.tags1 {
  margin-top: 8px;
}

.completed {
  color: green;
}

.ongoing {
  color: orange;
}

.type {
  margin-right: 8px;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 12px;
}

.code {
  background: #e6f7ff;
  color: #1890ff;
}

.video {
  background: #fff1e6;
  color: #fa8c16;
}

.photo {
  background: #f0fff4;
  color: #52c41a;
}

.design {
  background: #f9f0ff;
  color: #722ed1;
}
</style>