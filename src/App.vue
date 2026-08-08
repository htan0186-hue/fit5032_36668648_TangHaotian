<template>
  <nav class="navbar navbar-expand-lg bg-white border-bottom shadow-sm">
    <div class="container flex-wrap gap-2">
      <RouterLink class="navbar-brand fw-bold" :to="{ name: 'Home' }">
        htan-library
      </RouterLink>

      <div class="navbar-nav flex-row flex-wrap gap-2 gap-lg-3">
        <RouterLink class="nav-link" :to="{ name: 'Home' }">Home</RouterLink>
        <RouterLink class="nav-link" :to="{ name: 'About' }">About</RouterLink>
        <RouterLink class="nav-link" :to="{ name: 'LibraryData' }">
          Library Data
        </RouterLink>
        <RouterLink class="nav-link" :to="{ name: 'FirebaseRegister' }">
          Fire Register
        </RouterLink>
        <RouterLink class="nav-link" :to="{ name: 'FirebaseSignin' }">
          Fire Sign In
        </RouterLink>
        <RouterLink class="nav-link" :to="{ name: 'AddBook' }">
          Add Book
        </RouterLink>
        <RouterLink class="nav-link" :to="{ name: 'BookCounter' }">
          Book Counter
        </RouterLink>
        <RouterLink class="nav-link" :to="{ name: 'BookSales' }">
          Book Sales
        </RouterLink>
        <RouterLink class="nav-link" :to="{ name: 'GetWeather' }">
          Get Weather
        </RouterLink>
        <RouterLink class="nav-link" :to="{ name: 'CountBookAPI' }">
          CountBookAPI
        </RouterLink>
        <RouterLink class="nav-link" :to="{ name: 'GetAllBookAPI' }">
          GetAllBookAPI
        </RouterLink>
      </div>

      <div class="d-flex align-items-center flex-wrap justify-content-end gap-2 ms-auto">
        <span v-if="firebaseCurrentUser" class="small text-muted">
          Firebase: {{ firebaseCurrentUser.email }} / {{ firebaseCurrentRole }}
        </span>
        <RouterLink
          v-if="firebaseCurrentUser"
          class="btn btn-danger btn-sm"
          :to="{ name: 'FirebaseLogout' }"
        >
          Fire Logout
        </RouterLink>
        <span v-if="isAuthenticated" class="small text-muted">
          Signed in as {{ currentUser }}
        </span>
        <button
          v-if="isAuthenticated"
          type="button"
          class="btn btn-outline-secondary btn-sm"
          @click="logoutAndReturnHome"
        >
          Logout
        </button>
        <RouterLink
          v-else
          class="btn btn-primary btn-sm"
          :to="{ name: 'Login' }"
        >
          Lab 5 Login
        </RouterLink>
      </div>
    </div>
  </nav>

  <RouterView />
</template>

<script setup>
import { useRouter } from 'vue-router'
import { currentUser, isAuthenticated, logout } from './auth'
import { firebaseCurrentRole, firebaseCurrentUser } from './firebaseAuth'

const router = useRouter()

const logoutAndReturnHome = () => {
  logout()
  router.push({ name: 'Home' })
}
</script>
