<script setup>
import axios from 'axios'
import { ref } from 'vue'
import {
  cloudFunctionBaseUrl,
  getFunctionUrl,
  saveCloudFunctionBaseUrl,
} from '../cloudFunctions'

const baseUrlInput = ref(cloudFunctionBaseUrl.value)
const books = ref([])
const total = ref(null)
const error = ref('')
const loading = ref(false)

const loadBooksForSale = async () => {
  saveCloudFunctionBaseUrl(baseUrlInput.value)
  loading.value = true
  error.value = ''
  books.value = []
  total.value = null

  try {
    const url = getFunctionUrl('booksForSale')
    if (!url) throw new Error('Please paste your deployed Cloud Functions base URL.')

    const response = await axios.get(url)
    books.value = response.data.books
    total.value = response.data.total
  } catch (err) {
    error.value = err.response?.data?.error || err.message
    console.error('Cloud function booksForSale error:', err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="container py-5">
    <section class="mx-auto sales-panel">
      <p class="lab-label">FIT5032 Lab 9</p>
      <h1>Books For Sale</h1>

      <div class="card border-0 shadow-sm text-start mb-4">
        <div class="card-body p-4">
          <label class="form-label" for="sales-cloud-base-url">Cloud Functions Base URL</label>
          <input
            id="sales-cloud-base-url"
            v-model.trim="baseUrlInput"
            class="form-control"
            placeholder="https://REGION-PROJECT_ID.cloudfunctions.net"
            type="url"
          />
        </div>
      </div>

      <button class="btn btn-primary" type="button" :disabled="loading" @click="loadBooksForSale">
        {{ loading ? 'Loading...' : 'Load Books For Sale' }}
      </button>

      <p v-if="total !== null" class="mt-4">
        Showing {{ total }} book sale records from Firestore.
      </p>
      <p v-if="error" class="alert alert-danger mt-4">
        {{ error }}
      </p>

      <div v-if="books.length" class="table-responsive mt-4">
        <table class="table align-middle">
          <thead>
            <tr>
              <th>ISBN</th>
              <th>Book</th>
              <th>Sale Price</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="book in books" :key="book.id">
              <td>{{ book.isbn }}</td>
              <td>{{ book.name }}</td>
              <td>${{ book.salePrice }}</td>
              <td>{{ book.stockStatus }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </main>
</template>

<style scoped>
.sales-panel {
  max-width: 860px;
  text-align: center;
}
</style>
