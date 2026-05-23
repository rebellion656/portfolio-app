<template>
  <div>
    <h2>前端技能</h2>
    <SkillBar name="Vue3" level="65" />
    <SkillBar name="JavaScript" level="60" />
    <SkillBar name="HTML/CSS" level="85" />
    <h2>后端技能</h2>
    <SkillBar name="Node.js" level="40" />
    <h2>摄像摄影</h2>
    <SkillBar name="相机" level="85" color="rgb(221, 230, 168)" />
    <SkillBar name="ps" level="85" color="rgb(221, 230, 168)" />
    <SkillBar name="pr" level="75" color="rgb(221, 230, 168)" />
    <SkillBar name="剪映" level="85" color="rgb(221, 230, 168)" />
    <SkillBar name="打光" level="65" color="rgb(221, 230, 168)" />
  </div>
</template>
<script setup>
import SkillBar from '../components/SkillBar.vue'
</script>