<script setup>
const emit = defineEmits(['select'])
defineProps(['tags', 'selectable', 'selectedTag'])
//Tags得到父组件给的所有标签，
//selectable得到父组件给的是否可以选中
//selectTag得到父组件给的->当前哪个标签被选中
</script>

<template>
  <div class="tags">
    <span v-for="tag in tags" :key="tag" :class="{ active: selectable && selectedTag === tag }"
      @click="emit('select', tag)">{{ tag }}</span>
    <!--@click="emit('select', tag)"点击标签：父组件，这里选中了xxx-->
  </div>
</template>


<style scoped>
.tags span {
  margin: 0 5px;
  padding: 2px 6px;
  background: #eee;
  border-radius: 4px;
}

.active {
  background: rgb(221, 230, 168);
  color: white;
}
</style>