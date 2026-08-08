<script setup>
import { onMounted, ref, watch } from 'vue'
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db, withFirestoreTimeout } from '../Firebase/init'

const props = defineProps({
  refreshKey: {
    type: Number,
    default: 0,
  },
})

const books = ref([])
const loading = ref(false)
const error = ref('')
const message = ref('')

const booksCollection = collection(db, 'books')

const fetchBooks = async () => {
  loading.value = true
  error.value = ''
  message.value = ''

  try {
    const booksQuery = query(
      booksCollection,
      where('isbn', '>', 1000),
      orderBy('isbn', 'asc'),
      limit(5),
    )
    const snapshot = await withFirestoreTimeout(
      getDocs(booksQuery),
      'Retrieving books from Firestore',
    )

    books.value = snapshot.docs.map((bookDoc) => {
      const data = bookDoc.data()
      return {
        id: bookDoc.id,
        isbn: data.isbn,
        name: data.name,
        editIsbn: data.isbn,
        editName: data.name,
      }
    })
  } catch (err) {
    error.value = err.message
    console.error('Firestore query error:', err)
  } finally {
    loading.value = false
  }
}

const updateBook = async (book) => {
  error.value = ''
  message.value = ''

  try {
    await withFirestoreTimeout(
      updateDoc(doc(db, 'books', book.id), {
        isbn: Number(book.editIsbn),
        name: book.editName.trim(),
        updatedAt: serverTimestamp(),
      }),
      'Updating book in Firestore',
    )
    message.value = `Updated book: ${book.editName}`
    console.log('Firestore updated book:', book.id)
    await fetchBooks()
  } catch (err) {
    error.value = err.message
    console.error('Firestore update error:', err)
  }
}

const deleteBook = async (book) => {
  error.value = ''
  message.value = ''

  try {
    await withFirestoreTimeout(
      deleteDoc(doc(db, 'books', book.id)),
      'Deleting book from Firestore',
    )
    message.value = `Deleted book: ${book.name}`
    console.log('Firestore deleted book:', book.id)
    await fetchBooks()
  } catch (err) {
    error.value = err.message
    console.error('Firestore delete error:', err)
  }
}

watch(() => props.refreshKey, fetchBooks)
onMounted(fetchBooks)
</script>

<template>
  <section class="card border-0 shadow-sm mt-5">
    <div class="card-body p-4">
      <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <div>
          <h2 class="h4 mb-1">Firestore Book Query</h2>
          <p class="text-muted mb-0">
            Query: <code>where('isbn', '&gt;', 1000)</code>,
            <code>orderBy('isbn')</code>, <code>limit(5)</code>
          </p>
        </div>
        <button class="btn btn-outline-primary btn-sm" type="button" @click="fetchBooks">
          Refresh
        </button>
      </div>

      <div v-if="message" class="alert alert-success" role="alert">
        {{ message }}
      </div>
      <div v-if="error" class="alert alert-danger" role="alert">
        {{ error }}
      </div>
      <div v-if="loading" class="text-muted">Loading books from Firestore...</div>

      <div v-else-if="!books.length" class="alert alert-info mb-0" role="alert">
        No books with ISBN greater than 1000 were found.
      </div>

      <div v-else class="table-responsive">
        <table class="table align-middle">
          <thead>
            <tr>
              <th>Document ID</th>
              <th>ISBN</th>
              <th>Name</th>
              <th class="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="book in books" :key="book.id">
              <td>
                <code>{{ book.id }}</code>
              </td>
              <td>
                <input
                  v-model.number="book.editIsbn"
                  class="form-control form-control-sm"
                  type="number"
                  min="1"
                />
              </td>
              <td>
                <input
                  v-model.trim="book.editName"
                  class="form-control form-control-sm"
                  type="text"
                />
              </td>
              <td class="text-end">
                <button
                  class="btn btn-success btn-sm me-2"
                  type="button"
                  @click="updateBook(book)"
                >
                  Update
                </button>
                <button
                  class="btn btn-outline-danger btn-sm"
                  type="button"
                  @click="deleteBook(book)"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
