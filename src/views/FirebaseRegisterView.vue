<script setup>
import { reactive, ref } from 'vue'
import { registerFirebaseUser } from '../firebaseAuth'

const roles = ['reader', 'librarian', 'admin']
const form = reactive({
  email: '',
  password: '',
  role: 'reader',
})
const loading = ref(false)
const error = ref('')
const message = ref('')

const register = async () => {
  loading.value = true
  error.value = ''
  message.value = ''

  try {
    const user = await registerFirebaseUser(form)
    message.value = `Registered user: ${user.email}. Role: ${form.role}.`
  } catch (err) {
    error.value = err.code || err.message
    console.error('Firebase registration error:', err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="container py-5">
    <section class="mx-auto firebase-panel">
      <p class="lab-label">FIT5032 Week 7</p>
      <h1>Firebase Registration</h1>
      <p class="text-muted">
        Create a Firebase Authentication user and assign a role for the lab
        multi-role sign-in screenshots.
      </p>

      <form class="card border-0 shadow-sm" @submit.prevent="register">
        <div class="card-body p-4">
          <div class="mb-3 text-start">
            <label class="form-label" for="firebase-register-email">Email</label>
            <input
              id="firebase-register-email"
              v-model.trim="form.email"
              class="form-control"
              type="email"
              required
            />
          </div>

          <div class="mb-3 text-start">
            <label class="form-label" for="firebase-register-password">Password</label>
            <input
              id="firebase-register-password"
              v-model="form.password"
              class="form-control"
              type="password"
              minlength="6"
              required
            />
          </div>

          <div class="mb-4 text-start">
            <label class="form-label" for="firebase-register-role">Role</label>
            <select
              id="firebase-register-role"
              v-model="form.role"
              class="form-select"
              required
            >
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
            {{ loading ? 'Registering...' : 'Register' }}
          </button>
        </div>
      </form>
    </section>
  </main>
</template>

<style scoped>
.firebase-panel {
  max-width: 560px;
  text-align: center;
}
</style>
