<script setup>
import { computed } from 'vue'
import authors from '../assets/json/authors.json'

const authorsCount = computed(() => authors.length)

const totalBooks = computed(() => {
  return authors.reduce((total, author) => total + author.famousWorks.length, 0)
})

const apiResponse = computed(() => ({
  success: true,
  data: {
    authorsCount: authorsCount.value,
    totalBooks: totalBooks.value,
    authors: authors.map((author) => ({
      name: author.name,
      bookCount: author.famousWorks.length,
    })),
  },
  timestamp: new Date().toISOString(),
}))
</script>

<template>
  <main class="container py-5">
    <p class="text-uppercase text-primary fw-semibold mb-2">FIT5032 Lab 10</p>
    <h1 class="display-5 fw-bold mb-4">Count Book API</h1>

    <section class="row g-3 mb-4">
      <div class="col-md-6">
        <div class="border rounded-3 bg-white shadow-sm p-4">
          <p class="text-muted mb-1">Number of Authors</p>
          <p class="display-6 fw-bold mb-0">{{ authorsCount }}</p>
        </div>
      </div>
      <div class="col-md-6">
        <div class="border rounded-3 bg-white shadow-sm p-4">
          <p class="text-muted mb-1">Number of Books</p>
          <p class="display-6 fw-bold mb-0">{{ totalBooks }}</p>
        </div>
      </div>
    </section>

    <section class="border rounded-3 bg-white shadow-sm p-4">
      <h2 class="h4 mb-3">API Response</h2>
      <pre class="bg-light border rounded p-3 mb-0">{{ JSON.stringify(apiResponse, null, 2) }}</pre>
    </section>
  </main>
</template>
