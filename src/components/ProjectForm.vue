<template>
  <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
    <div class="modal">
      <h3>{{ titleMode }}</h3>
      <form @submit.prevent="submitForm">

        <!-- 项目类别 -->
        <div class="form-item">
          <label>项目类别 *</label>
          <select v-model="form.type" required>
            <option value="code">代码</option>
            <option value="video">视频</option>
            <option value="photo">摄影</option>
            <option value="design">设计</option>
          </select>
        </div>

        <!-- 标题 -->
        <div class="form-item">
          <label>项目标题 *</label>
          <input v-model="form.title" required placeholder="请输入标题" />
        </div>

        <!-- 描述 -->
        <div class="form-item">
          <label>项目描述 *</label>
          <textarea v-model="form.description" required rows="4" placeholder="请输入描述"></textarea>
        </div>

        <!-- 技术栈 -->
        <div class="form-item">
          <label>技术栈（逗号分隔）</label>
          <input v-model="techStr" placeholder="例如：Vue3,JavaScript,CSS,ps,pr" />
        </div>

        <!-- 封面图 -->
        <div class="form-item">
          <label>封面图 </label>
          <input v-model="form.cover" placeholder="图片链接" />
          <input type="file" accept="image/*" @change="uploadCover" />
          <div v-if="previewCover" class="preview">
            <img :src="previewCover" style="height:80px;">
          </div>
        </div>
        <!-- 作品展示图（可上传多张） -->
        <div class="form-item">
          <label>作品展示图（可多选）</label>
          <!-- 加上旧图预览，编辑时就会显示原来的图 -->
          <div v-if="form.resource?.length" class="old-images">
            <p style="font-size:12px; color:#666; margin:4px 0;">已有图片（上传新图会追加）：</p>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <img v-for="(url, idx) in form.resource" :key="idx" :src="url"
                style="width:60px; height:60px; object-fit:cover; border-radius:4px;">
            </div>
          </div>
          <input type="file" accept="image/*" multiple @change="uploadImages" />
        </div>

        <!-- 作品视频 -->
        <div class="form-item">
          <label>作品视频（上传）</label>
          <input type="file" accept="video/*" @change="uploadVideo" />
        </div>
        <!-- 演示链接 -->
        <div class="form-item">
          <label>演示链接</label>
          <input v-model="form.demo" placeholder="在线演示地址" />
        </div>

        <!-- GitHub -->
        <div class="form-item">
          <label>GitHub 链接</label>
          <input v-model="form.github" placeholder="仓库地址" />
        </div>

        <!-- 状态 -->
        <div class="form-item">
          <label>项目状态 *</label>
          <select v-model="form.status" required>
            <option value="ongoing">进行中</option>
            <option value="completed">已完成</option>
          </select>
        </div>

        <!-- 标签 -->
        <div class="form-item">
          <label>标签（逗号分隔）</label>
          <input v-model="tagStr" placeholder="例如：前端,网页,作品" />
        </div>

        <div class="form-buttons">
          <button type="button" @click="closeModal">取消</button>
          <button type="submit">确认提交</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, inject } from 'vue'

const props = defineProps(['show', 'project'])
const emit = defineEmits(['close', 'success'])

const addProject = inject('addProject')
const updateProject = inject('updateProject')

const showModal = ref(props.show)
watch(() => props.show, (v) => (showModal.value = v))

// 表单数据
const form = ref({
  type: 'code',
  title: '',
  description: '',
  techStack: [],
  cover: '',
  demo: '',
  github: '',
  status: 'ongoing',
  tags: [],
  resource: []
})

// 字符串转数组（方便输入）
const techStr = ref('')
const tagStr = ref('')
// 预览 + 上传
const previewCover = ref('')
const coverFile = ref(null)
const imageFiles = ref([])
const videoFile = ref(null)

// 上传封面
function uploadCover(e) {
  const file = e.target.files[0]
  if (!file) return
  coverFile.value = file
  previewCover.value = URL.createObjectURL(file)
}

// 上传展示图
function uploadImages(e) {
  imageFiles.value = Array.from(e.target.files)
}

// 上传视频
function uploadVideo(e) {
  videoFile.value = e.target.files[0]
}
// 标题：添加 / 编辑
const titleMode = ref('添加项目')

// 监听编辑项目传入
watch(() => props.project, (p) => {
  if (p) {
    titleMode.value = '编辑项目'
    form.value = { ...p }
    techStr.value = p.techStack.join(', ')
    tagStr.value = p.tags.join(', ')

    // 编辑时显示旧封面预览，并重置上传文件
    previewCover.value = p.cover || ''
    coverFile.value = null
    imageFiles.value = []
    videoFile.value = null
  } else {
    resetForm()
  }
}, { immediate: true })

// 提交
function submitForm() {
  form.value.techStack = techStr.value.split(',').map(i => i.trim()).filter(Boolean)
  form.value.tags = tagStr.value.split(',').map(i => i.trim()).filter(Boolean)

  // 处理上传的图片/视频，变成可访问的本地链接
  if (coverFile.value) form.value.cover = URL.createObjectURL(coverFile.value)
  if (imageFiles.value.length) {
    const newImages = imageFiles.value.map(f => URL.createObjectURL(f))
    // 保留原来的 resource，再把新图追加进去 
    form.value.resource = [...form.value.resource, ...newImages]
  }
  if (videoFile.value) {
    form.value.demo = URL.createObjectURL(videoFile.value)
  }

  if (props.project) {
    updateProject(props.project.id, form.value)
  } else {
    addProject(form.value)
  }
  emit('success')
  closeModal()
}

function resetForm() {
  titleMode.value = '添加项目'
  form.value = {
    type: 'code', title: '', description: '', techStack: [],
    cover: '', demo: '', github: '', status: 'ongoing', tags: [], resource: []
  }
  techStr.value = ''
  tagStr.value = ''
}

function closeModal() {
  emit('close')
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.modal {
  background: white;
  width: 90%;
  max-width: 600px;
  max-height: 85vh;
  padding: 25px;
  border-radius: 10px;
  overflow-y: auto;
}

.form-item {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 6px;
  font-weight: 500;
}

input,
select,
textarea {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
}

.form-buttons {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 20px;
}

button {
  padding: 8px 16px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}

button[type="submit"] {
  background: #42b983;
  color: white;
}
</style>