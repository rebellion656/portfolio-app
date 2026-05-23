<template>
  <div class="about-page">
    <div class="about-card">
      <!-- 头像区域 -->
      <div class="avatar-wrapper">
        <img src="/avatar/avatar1.jpg" alt="头像" class="avatar" />
      </div>

      <!-- 标题 -->
      <h2 class="about-title">关于我</h2>

      <!-- 自我介绍 -->
      <div class="intro">
        <p>
          你好！我是一名<strong>数字媒体技术专业</strong>的在校大学生。
        </p>
        <p>
          在校期间既学习了WEB程序设计与开发、C++ 程序设计、数据结构等编程基础也在视觉设计、影视剪辑、摄影创作等方向持续实践，参与过国家级大创项目、学科竞赛及校园影像记录等多项实战任务。
          拥有丰富的实战项目经验，热衷于将创意想法通过技术与设计呈现。
        </p>
        <p>
          喜欢探索新鲜事物，喜欢从0到1创造作品的过程。
        </p>
      </div>

      <!-- 联系方式 -->
      <div class="contact-section">
        <h3>联系方式</h3>
        <ul class="contact-list">
          <li>
            <span>📩 邮箱</span>
            <span>even294@qq.com</span>
          </li>
          <li>
            <span>💻 GitHub</span>
            <a href="https://github.com/rebellion656" target="_blank">https://github.com/rebellion656</a>
          </li>
          <li>
            <span>🐧 QQ</span>
            <span>2943680665</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
// 这里可以写你的业务逻辑
</script>

<style scoped>
/* 页面整体布局 */
.about-page {
  min-height: 100vh;
  padding: 40px 20px;
  background-color: #f7fcff;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

/* 卡片样式 */
.about-card {
  width: 100%;
  max-width: 700px;
  background: white;
  border-radius: 20px;
  padding: 45px;
  box-shadow: 0 8px 30px rgba(121, 174, 209, 0.15);
  text-align: center;
}

/* 头像 */
.avatar-wrapper {
  margin-bottom: 25px;
}

.avatar {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #79aed1;
  box-shadow: 0 4px 12px rgba(121, 174, 209, 0.2);
}

/* 标题 */
.about-title {
  font-size: 28px;
  color: #3a3a3a;
  margin-bottom: 20px;
  position: relative;
  display: inline-block;
}

.about-title::after {
  content: "";
  width: 60%;
  height: 3px;
  background-color: #79aed1;
  position: absolute;
  bottom: -8px;
  left: 20%;
  border-radius: 2px;
}

/* 自我介绍 */
.intro {
  text-align: left;
  line-height: 1.8;
  font-size: 16px;
  color: #555;
  margin-bottom: 35px;
}

.intro p {
  margin: 12px 0;
}

.intro strong {
  color: #79aed1;
  font-weight: 600;
}

/* 联系方式区域 */
.contact-section {
  text-align: left;
}

.contact-section h3 {
  font-size: 20px;
  color: #3a3a3a;
  margin-bottom: 15px;
  padding-left: 8px;
  border-left: 4px solid #79aed1;
}

/* 联系列表 */
.contact-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.contact-list li {
  display: flex;
  justify-content: space-between;
  padding: 10px 15px;
  margin-bottom: 8px;
  background-color: #f2f9ff;
  border-radius: 10px;
  font-size: 15px;
}

.contact-list li span:first-child {
  color: #79aed1;
  font-weight: 500;
}

.contact-list a {
  color: #79aed1;
  text-decoration: none;
  font-weight: 500;
}

.contact-list a:hover {
  text-decoration: underline;
}
</style>