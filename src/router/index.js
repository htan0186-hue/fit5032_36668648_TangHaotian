import { createRouter, createWebHistory } from 'vue-router'
import { isAuthenticated } from '../auth'
import JSON from '../components/JSON.vue'
import AboutView from '../views/AboutView.vue'
import AccessDeniedView from '../views/AccessDeniedView.vue'
import AddBookView from '../views/AddBookView.vue'
import BookSalesView from '../views/BookSalesView.vue'
import CountBookAPIView from '../views/CountBookAPIView.vue'
import FirebaseLogoutView from '../views/FirebaseLogoutView.vue'
import FirebaseRegisterView from '../views/FirebaseRegisterView.vue'
import FirebaseSigninView from '../views/FirebaseSigninView.vue'
import GetAllBookAPIView from '../views/GetAllBookAPIView.vue'
import GetBookCountView from '../views/GetBookCountView.vue'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import WeatherView from '../views/WeatherView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView,
  },
  {
    path: '/about',
    name: 'About',
    component: AboutView,
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView,
  },
  {
    path: '/firebase-register',
    name: 'FirebaseRegister',
    component: FirebaseRegisterView,
  },
  {
    path: '/firebase-signin',
    name: 'FirebaseSignin',
    component: FirebaseSigninView,
  },
  {
    path: '/firebase-logout',
    name: 'FirebaseLogout',
    component: FirebaseLogoutView,
  },
  {
    path: '/access-denied',
    name: 'AccessDenied',
    component: AccessDeniedView,
  },
  {
    path: '/library-data',
    name: 'LibraryData',
    component: JSON,
  },
  {
    path: '/add-book',
    name: 'AddBook',
    component: AddBookView,
  },
  {
    path: '/book-counter',
    name: 'BookCounter',
    component: GetBookCountView,
  },
  {
    path: '/book-sales',
    name: 'BookSales',
    component: BookSalesView,
  },
  {
    path: '/WeatherCheck',
    name: 'GetWeather',
    component: WeatherView,
  },
  {
    path: '/CountBookAPI',
    name: 'CountBookAPI',
    component: CountBookAPIView,
  },
  {
    path: '/GetAllBookAPI',
    name: 'GetAllBookAPI',
    component: GetAllBookAPIView,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !isAuthenticated.value) {
    return {
      name: 'AccessDenied',
      query: {
        redirect: to.fullPath,
      },
    }
  }

  return true
})

export default router
