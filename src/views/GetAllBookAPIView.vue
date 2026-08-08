<script setup>
import { computed } from 'vue'
import authors from '../assets/json/authors.json'

const apiResponse = computed(() => ({
  success: true,
  data: authors.flatMap((author) =>
    author.famousWorks.map((book) => ({
      title: book.title,
      year: book.year,
      author: author.name,
      authorId: author.id,
      genres: author.genres,
    })),
  ),
  totalBooks: authors.reduce((total, author) => total + author.famousWorks.length, 0),
  timestamp: new Date().toISOString(),
}))
</script>

<template>
  <main class="container py-5">
    <p class="text-uppercase text-primary fw-semibold mb-2">FIT5032 Lab 10</p>
    <h1 class="display-5 fw-bold mb-4">GetAllBookAPI</h1>

    <section class="border rounded-3 bg-white shadow-sm p-4">
      <h2 class="h4 mb-3">All Books in JSON Format</h2>
      <pre class="bg-light border rounded p-3 mb-0">{{ JSON.stringify(apiResponse, null, 2) }}</pre>
    </section>
  </main>
</template>
