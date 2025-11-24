/**
 * @ver 1.24
 * 后台服务脚本
 * 使用内存缓存策略，最大程度减少异步 IO 带来的样式注入延迟
 */
import { getDefaultPluginConfig, getStoredConfig, STORAGE_KEY, type PluginConfig } from './utils/configStorage'
import { log } from './utils/log'

// 内存缓存配置，用于加速读取
let config: PluginConfig = getDefaultPluginConfig()

// 更新缓存的函数
async function updateCache() {
  config = await getStoredConfig()

  log.trace('已更新缓存配置', config)
}

// Service Worker 启动时立即初始化缓存
void updateCache()

// 监听配置变化，实时更新缓存
chrome.storage.onChanged.addListener((changes) => {
  if (changes[STORAGE_KEY]) {
    void updateCache()
  }
})

// 监听网页导航
chrome.webNavigation.onCommitted.addListener((details) => {
  if (!config.enabled || !config.cssContent) {
    // 用户软关闭或者没有填写 CSS 的时候，不执行后续逻辑
    return
  }

  // 排除明确不允许注入的内部页面
  // Chrome 官方文档明确表明这些协议无法注入
  if (
    details.url.startsWith('chrome://') ||
    details.url.startsWith('chrome-extension://') ||
    details.url.startsWith('chrome-untrusted://') ||
    details.url.startsWith('devtools://') ||
    details.url.startsWith('edge://') ||
    details.url.startsWith('javascript:') ||
    details.url.startsWith('data:') ||
    details.url.startsWith('view-source:')
  ) {
    return
  }

  // 尝试注入 CSS，对于预期的失败（如 frame 已销毁、特殊 about: 页面等）静默忽略
  chrome.scripting
    .insertCSS({
      target: {
        tabId: details.tabId,
        frameIds: [details.frameId],
      },
      css: config.cssContent,
      origin: 'USER',
    })
    .then(() => {
      log.trace(`当前页面 ${details.url} 注入成功`)
    })
    .catch((error: unknown) => {
      log.warn('注入失败', error)
    })
})
