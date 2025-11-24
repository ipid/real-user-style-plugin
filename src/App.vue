<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { ElSwitch, ElInput } from 'element-plus'
import { getDefaultPluginConfig, getStoredConfig, saveStoredConfig, type PluginConfig } from './utils/configStorage'

const config = ref<PluginConfig>(getDefaultPluginConfig())
const loading = ref(true)

// 初始化：读取配置
onMounted(async () => {
  config.value = await getStoredConfig()
  loading.value = false
})

watch(
  config,
  async (newConfig) => {
    if (loading.value) return // 避免加载过程设置 config 导致触发自动保存
    await saveStoredConfig(newConfig)
  },
  { deep: true, flush: 'sync' },
)
</script>

<template>
  <div :class="$style.container">
    <div :class="$style.header">
      <h1 :class="$style.title">工具: 注入「用户来源」样式</h1>
      <div :class="$style.control">
        <span :class="$style.label">{{ config.enabled ? 'ON' : 'OFF' }}</span>
        <ElSwitch v-model="config.enabled" />
      </div>
    </div>

    <ElInput
      v-model="config.cssContent"
      type="textarea"
      :rows="15"
      placeholder="在此输入 CSS 样式..."
      :input-style="{ fontFamily: 'monospace', fontSize: '12px' }"
      resize="none"
    />
  </div>
</template>

<style module lang="scss">
.container {
  width: 400px;
  padding: 16px;
  background-color: #fff;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.control {
  display: flex;
  align-items: center;
  gap: 8px;
}

.label {
  font-size: 12px;
  color: #666;
}
</style>
