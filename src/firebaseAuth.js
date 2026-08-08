import { computed, ref } from 'vue'
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { firebaseApp } from './firebase'

export const firebaseAuth = getAuth(firebaseApp)
export const firebaseCurrentUser = ref(null)
export const firebaseCurrentRole = ref('')
export const firebaseAuthError = ref('')
export const firebaseAuthMessage = ref('')

export const firebaseUserEmail = computed(() => {
  return firebaseCurrentUser.value?.email || 'No Firebase user signed in'
})

export const firebaseUserLabel = computed(() => {
  if (!firebaseCurrentUser.value) return 'No Firebase user'
  return `${firebaseCurrentUser.value.email} (${firebaseCurrentRole.value || 'no role'})`
})

const normaliseEmail = (email) => email.trim().toLowerCase()
const roleStorageKey = (email) => `fit5032-role:${normaliseEmail(email)}`

const saveUserRole = (email, role) => {
  localStorage.setItem(roleStorageKey(email), role)
}

const getUserRole = (email) => {
  return localStorage.getItem(roleStorageKey(email)) || ''
}

onAuthStateChanged(firebaseAuth, (user) => {
  firebaseCurrentUser.value = user
  firebaseCurrentRole.value = user?.email ? getUserRole(user.email) : ''
  console.log('Firebase auth state changed. Current user:', user)
  console.log('Firebase current role:', firebaseCurrentRole.value || 'none')
})

export const registerFirebaseUser = async ({ email, password, role }) => {
  firebaseAuthError.value = ''
  firebaseAuthMessage.value = ''

  const credential = await createUserWithEmailAndPassword(
    firebaseAuth,
    normaliseEmail(email),
    password,
  )

  saveUserRole(credential.user.email, role)
  firebaseCurrentRole.value = role
  firebaseAuthMessage.value = `Registered ${credential.user.email} as ${role}.`

  console.log('Firebase registered user:', credential.user)
  console.log('Firebase registered role:', role)

  return credential.user
}

export const signInFirebaseUser = async ({ email, password, role }) => {
  firebaseAuthError.value = ''
  firebaseAuthMessage.value = ''

  const credential = await signInWithEmailAndPassword(
    firebaseAuth,
    normaliseEmail(email),
    password,
  )
  const storedRole = getUserRole(credential.user.email)

  if (storedRole && storedRole !== role) {
    await signOut(firebaseAuth)
    throw new Error(
      `This account is registered as ${storedRole}, not ${role}. Choose the correct role.`,
    )
  }

  const activeRole = storedRole || role
  saveUserRole(credential.user.email, activeRole)
  firebaseCurrentRole.value = activeRole
  firebaseAuthMessage.value = `Signed in as ${credential.user.email} with ${activeRole} role.`

  console.log('Firebase current user:', credential.user)
  console.log('Firebase current user email:', credential.user.email)
  console.log('Firebase current user uid:', credential.user.uid)
  console.log('Firebase current role:', activeRole)

  return credential.user
}

export const logoutFirebaseUser = async () => {
  firebaseAuthError.value = ''
  firebaseAuthMessage.value = ''

  await signOut(firebaseAuth)
  firebaseCurrentRole.value = ''
  firebaseAuthMessage.value = 'Firebase user signed out.'

  console.log('Firebase current user after logout:', firebaseAuth.currentUser)
  console.log('Firebase current role after logout:', firebaseCurrentRole.value || 'none')
}
