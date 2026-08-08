<script setup>
import { ref } from 'vue'
import {
  firebaseCurrentRole,
  firebaseCurrentUser,
  firebaseUserEmail,
  logoutFirebaseUser,
} from '../firebaseAuth'

const loading = ref(false)
const message = ref('')
const error = ref('')

const logout = async () => {
  loading.value = true
  message.value = ''
  error.value = ''

  try {
    await logoutFirebaseUser()
    message.value = 'Logged out. The developer console now shows current user as null.'
  } catch (err) {
    error.value = err.code || err.message
    console.error('Firebase logout error:', err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="container py-5">
    <section class="mx-auto firebase-panel">
      <p class="lab-label">FIT5032 Week 7</p>
      <h1>Firebase Logout</h1>
      <p class="text-muted">
        Click logout and keep the developer console visible to show that the
        current Firebase user has been cleared.
      </p>

      <section class="card border-0 shadow-sm text-start mb-4">
        <div class="card-body">
          <h2 class="h5">Before / Current State</h2>
          <p class="mb-1"><strong>Email:</strong> {{ firebaseUserEmail }}</p>
          <p class="mb-1">
            <strong>UID:</strong> {{ firebaseCurrentUser?.uid || 'No UID' }}
          </p>
          <p class="mb-0">
            <strong>Role:</strong> {{ firebaseCurrentRole || 'No role selected' }}
          </p>
        </div>
      </section>

      <button class="btn btn-danger" type="button" :disabled="loading" @click="logout">
        {{ loading ? 'Logging out...' : 'Log Out Firebase User' }}
      </button>

      <div v-if="message" class="alert alert-success mt-4" role="alert">
        {{ message }}
      </div>
      <div v-if="error" class="alert alert-danger mt-4" role="alert">
        {{ error }}
      </div>
    </section>
  </main>
</template>

<style scoped>
.firebase-panel {
  max-width: 620px;
  text-align: center;
}
</style>
