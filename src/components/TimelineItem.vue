<template>
  <div class="item">
    <div class="time">{{ time }}</div>
    <div class="content">
      <h4>{{ title }}</h4>
      <p>{{ description }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps(['time', 'title', 'description'])
</script>

<style scoped>
.item {
  display: flex;
  margin: 30px 0;
  border-left: 2px solid #a5c7de;
  padding: 10px 25px;
}

.time {
  color: #625d5d;
  width: 120px;
  font-size: 14px;
}

.content {
  flex: 1;
}

.content h4 {
  margin: 0 0 8px 0;
  color: #555;
  font-size: 16px;
  font-weight: 500;
}

.content p {
  margin: 0;
  color: #777;
  font-size: 14px;
  line-height: 1.6;
}
</style>