<script setup lang="ts">
import { ref, useCssModule } from 'vue'
import { ElButton, ElMessage } from 'element-plus'

const $s = useCssModule()
const tabInfo = ref<string>('')

const handleClick = async () => {
  try {
    // 调用 Chrome Tabs API 获取当前标签页信息
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })

    if (tab) {
      tabInfo.value = `当前标签页标题: ${String(tab.title)}\nURL: ${String(tab.url)}`
      ElMessage.success('成功获取当前标签页信息！')
    } else {
      ElMessage.warning('未找到当前标签页')
    }
  } catch (error) {
    console.error('调用 Chrome API 失败:', error)
    ElMessage.error('调用 Chrome API 失败')
  }
}
</script>

<template>
  <div :class="$s.container">
    <h1 class="public-class" :class="$s.title">Hello, world!</h1>
    <p :class="$s.description">这是一个基于 Vue 3 + Vite + TypeScript 的 Chrome 扩展演示</p>

    <ElButton type="primary" @click="handleClick"> 调用浏览器 API </ElButton>

    <div v-if="tabInfo" :class="$s.result">
      <h3 :class="$s.result_title">获取的信息：</h3>
      <pre :class="$s.result_content">{{ tabInfo }}</pre>
    </div>
  </div>
</template>

<style module lang="scss">
.container {
  padding: 20px;
  min-width: 400px;
  max-width: 500px;
}

.title {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 10px;
}

.description {
  font-size: 14px;
  color: #666;
  margin-bottom: 20px;
  line-height: 1.5;
}

.result {
  margin-top: 20px;
  padding: 15px;
  background-color: #f5f5f5;
  border-radius: 4px;
}

.result_title {
  font-size: 16px;
  margin-bottom: 10px;
  color: #333;
}

.result_content {
  font-size: 13px;
  color: #666;
  white-space: pre-wrap;
  overflow-wrap: break-word;
  margin: 0;
}
</style>
