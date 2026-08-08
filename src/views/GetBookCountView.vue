<script setup>
import axios from 'axios'
import { ref } from 'vue'
import {
  cloudFunctionBaseUrl,
  getFunctionUrl,
  saveCloudFunctionBaseUrl,
} from '../cloudFunctions'

const baseUrlInput = ref(cloudFunctionBaseUrl.value)
const count = ref(null)
const error = ref('')
const loading = ref(false)

const saveUrl = () => {
  saveCloudFunctionBaseUrl(baseUrlInput.value)
}

const getBookCount = async () => {
  saveUrl()
  loading.value = true
  error.value = ''
  count.value = null

  try {
    const url = getFunctionUrl('countBooks')
    if (!url) throw new Error('Please paste your deployed Cloud Functions base URL.')

    const response = await axios.get(url)
    count.value = response.data.count
  } catch (err) {
    error.value = err.response?.data?.error || err.message
    console.error('Cloud function countBooks error:', err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="container py-5">
    <section class="mx-auto cloud-panel">
      <p class="lab-label">FIT5032 Lab 9</p>
      <h1>Book Counter</h1>

      <div class="card border-0 shadow-sm text-start mb-4">
        <div class="card-body p-4">
          <label class="form-label" for="cloud-base-url">Cloud Functions Base URL</label>
          <input
            id="cloud-base-url"
            v-model.trim="baseUrlInput"
            class="form-control"
            placeholder="https://REGION-PROJECT_ID.cloudfunctions.net"
            type="url"
          />
          <button class="btn btn-outline-secondary btn-sm mt-3" type="button" @click="saveUrl">
            Save URL
          </button>
        </div>
      </div>

      <button class="btn btn-primary" type="button" :disabled="loading" @click="getBookCount">
        {{ loading ? 'Counting...' : 'Get Book Count' }}
      </button>

      <p v-if="count !== null" class="result-text mt-4">
        Total number of books: {{ count }}
      </p>
      <p v-if="error" class="alert alert-danger mt-4">
        {{ error }}
      </p>
    </section>
  </main>
</template>

<style scoped>
.cloud-panel {
  max-width: 720px;
  text-align: center;
}

.result-text {
  font-size: 1.5rem;
  font-weight: 700;
}
</style>
