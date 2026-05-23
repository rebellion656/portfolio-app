<template>
  <div>
    <label>{{ name }}</label>
    <div class="bar">
      <div class="fill" :style="{ width: level + '%', background: color }"></div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  name: String,
  level: { type: Number, validator: v => v >= 0 && v <= 100 },
  color: { type: String, default: '#a5c7de' } 
})
</script>

<style scoped>
/* 标签文字美化 */
label {
  display: block;
  margin-bottom: 8px;
  font-size: 15px;
  color: #555;
  font-weight: 500;
}

/* 进度条底板  */
.bar {
  width: 30%;
  height: 13px;
  background: #f0f3f6;
  border-radius: 10px;
  margin: 0 0 16px 0;
  overflow: hidden;
}

/* 进度条填充 */
.fill {
  height: 100%;
  border-radius: 10px;
  transition: width 0.8s ease;
}
</style>