<script setup>
import { reactive, ref } from 'vue'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import BookList from '../components/BookList.vue'
import { db, withFirestoreTimeout } from '../Firebase/init'

const bookForm = reactive({
  isbn: 1001,
  name: '',
})
const loading = ref(false)
const error = ref('')
const message = ref('')
const refreshKey = ref(0)

const addBook = async () => {
  loading.value = true
  error.value = ''
  message.value = ''

  try {
    const newBook = {
      isbn: Number(bookForm.isbn),
      name: bookForm.name.trim(),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }

    const docRef = await withFirestoreTimeout(
      addDoc(collection(db, 'books'), newBook),
      'Adding book to Firestore',
    )
    message.value = `Added "${newBook.name}" to Firestore books collection. Document ID: ${docRef.id}`
    console.log('Firestore added book:', { id: docRef.id, ...newBook })

    bookForm.isbn = Number(bookForm.isbn) + 1
    bookForm.name = ''
    refreshKey.value += 1
  } catch (err) {
    error.value = err.message
    console.error('Firestore add book error:', err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="container py-5">
    <section class="mx-auto add-book-panel">
      <p class="lab-label">FIT5032 Lab 8</p>
      <h1>Add Book</h1>
      <p class="text-muted">
        Add book documents to the Firestore <code>books</code> collection. ISBN
        is saved as a number.
      </p>

      <form class="card border-0 shadow-sm text-start" @submit.prevent="addBook">
        <div class="card-body p-4">
          <div class="row g-3">
            <div class="col-12 col-md-4">
              <label class="form-label" for="book-isbn">ISBN</label>
              <input
                id="book-isbn"
                v-model.number="bookForm.isbn"
                class="form-control"
                type="number"
                min="1"
                required
              />
            </div>

            <div class="col-12 col-md-8">
              <label class="form-label" for="book-name">Book Name</label>
              <input
                id="book-name"
                v-model.trim="bookForm.name"
                class="form-control"
                type="text"
                required
              />
            </div>
          </div>

          <div v-if="message" class="alert alert-success mt-4" role="alert">
            {{ message }}
          </div>
          <div v-if="error" class="alert alert-danger mt-4" role="alert">
            {{ error }}
          </div>

          <button class="btn btn-primary mt-4" type="submit" :disabled="loading">
            {{ loading ? 'Adding...' : 'Add Book' }}
          </button>
        </div>
      </form>

      <BookList :refresh-key="refreshKey" />
    </section>
  </main>
</template>

<style scoped>
.add-book-panel {
  max-width: 920px;
}
</style>
