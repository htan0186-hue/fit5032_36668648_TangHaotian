import { ref } from 'vue'

export const cloudFunctionBaseUrl = ref(
  localStorage.getItem('fit5032-cloud-function-base-url') || 'http://47.243.116.226:3009',
)

export const saveCloudFunctionBaseUrl = (url) => {
  const trimmedUrl = url.trim().replace(/\/$/, '')
  cloudFunctionBaseUrl.value = trimmedUrl
  localStorage.setItem('fit5032-cloud-function-base-url', trimmedUrl)
}

export const getFunctionUrl = (functionName) => {
  if (!cloudFunctionBaseUrl.value) return ''
  return `${cloudFunctionBaseUrl.value}/${functionName}`
}
