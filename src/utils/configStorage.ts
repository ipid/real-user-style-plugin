/**
 * @ver 1.24
 * 存储管理模块 - 极简实现
 */

import { log } from './log'

export const STORAGE_KEY = 'user_style_config'

export interface PluginConfig {
  enabled: boolean
  cssContent: string
}

export function getDefaultPluginConfig(): PluginConfig {
  return {
    enabled: false,
    cssContent: '',
  }
}

/** 校验配置数据格式 */
function isValidStorage(data: unknown): data is PluginConfig {
  const config = data as PluginConfig | null

  try {
    return typeof config?.enabled === 'boolean' && typeof config.cssContent === 'string'
  } catch {
    return false
  }
}

/**
 * 读取配置
 * 从 storage 中读取 JSON 字符串并解析，自动合并默认值
 */
export async function getStoredConfig(): Promise<PluginConfig> {
  try {
    const result = await chrome.storage.local.get(STORAGE_KEY)
    const data = result[STORAGE_KEY]

    if (isValidStorage(data)) {
      return data
    }
  } catch (error: unknown) {
    log.err('读取配置失败，使用默认配置兜底：', error)
  }

  return getDefaultPluginConfig()
}

/**
 * 保存配置
 * 将配置对象序列化为 JSON 字符串保存
 */
export async function saveStoredConfig(config: PluginConfig): Promise<void> {
  const postprocessedConfig = {
    enabled: config.enabled,
    cssContent: config.cssContent.trim(),
  }

  await chrome.storage.local
    .set({ [STORAGE_KEY]: postprocessedConfig })
    .then(() => {
      log.trace('保存配置成功', postprocessedConfig)
    })
    .catch((error: unknown) => {
      log.err('保存配置失败', error)
    })
}
