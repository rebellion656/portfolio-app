<template>
  <div class="not-found">
    <h1>404</h1>
    <p>页面不存在或已丢失</p>
    <router-link to="/" class="back-home">返回首页</router-link>
  </div>
</template>

<style scoped>
.not-found {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #333;
}

h1 {
  font-size: 80px;
  margin: 0;
  color: #79aed1;
}

p {
  font-size: 18px;
  margin: 10px 0 30px;
}

.back-home {
  padding: 10px 20px;
  background: #79aed1;
  color: white;
  border-radius: 6px;
  text-decoration: none;
}
</style>