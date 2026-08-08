<script setup>
import { reactive, ref } from 'vue'
import {
  firebaseCurrentRole,
  firebaseCurrentUser,
  firebaseUserEmail,
  signInFirebaseUser,
} from '../firebaseAuth'

const roles = ['reader', 'librarian', 'admin']
const form = reactive({
  email: '',
  password: '',
  role: 'reader',
})
const loading = ref(false)
const error = ref('')
const message = ref('')

const signIn = async () => {
  loading.value = true
  error.value = ''
  message.value = ''

  try {
    const user = await signInFirebaseUser(form)
    message.value = `Current user: ${user.email}. Role: ${firebaseCurrentRole.value}.`
  } catch (err) {
    error.value = err.code || err.message
    console.error('Firebase sign in error:', err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="container py-5">
    <section class="mx-auto firebase-panel">
      <p class="lab-label">FIT5032 Week 7</p>
      <h1>Firebase Sign In</h1>
      <p class="text-muted">
        Sign in with Firebase Authentication. Keep the browser console open to
        show the current user object for your screenshot.
      </p>

      <form class="card border-0 shadow-sm mb-4" @submit.prevent="signIn">
        <div class="card-body p-4">
          <div class="mb-3 text-start">
            <label class="form-label" for="firebase-signin-email">Email</label>
            <input
              id="firebase-signin-email"
              v-model.trim="form.email"
              class="form-control"
              type="email"
              required
            />
          </div>

          <div class="mb-3 text-start">
            <label class="form-label" for="firebase-signin-password">Password</label>
            <input
              id="firebase-signin-password"
              v-model="form.password"
              class="form-control"
              type="password"
              required
            />
          </div>

          <div class="mb-4 text-start">
            <label class="form-label" for="firebase-signin-role">Role</label>
            <select id="firebase-signin-role" v-model="form.role" class="form-select">
              <option v-for="role in roles" :key="role" :value="role">
                {{ role }}
              </option>
            </select>
          </div>

          <div v-if="message" class="alert alert-success" role="alert">
            {{ message }}
          </div>
          <div v-if="error" class="alert alert-danger" role="alert">
            {{ error }}
          </div>

          <button class="btn btn-primary" type="submit" :disabled="loading">
            {{ loading ? 'Signing in...' : 'Sign In' }}
          </button>
        </div>
      </form>

      <section class="card border-0 shadow-sm text-start">
        <div class="card-body">
          <h2 class="h5">Current Firebase User</h2>
          <p class="mb-1"><strong>Email:</strong> {{ firebaseUserEmail }}</p>
          <p class="mb-1">
            <strong>UID:</strong> {{ firebaseCurrentUser?.uid || 'No UID' }}
          </p>
          <p class="mb-0">
            <strong>Role:</strong> {{ firebaseCurrentRole || 'No role selected' }}
          </p>
        </div>
      </section>
    </section>
  </main>
</template>

<style scoped>
.firebase-panel {
  max-width: 620px;
  text-align: center;
}
</style>
