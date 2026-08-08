import { getApps, initializeApp } from 'firebase/app'
import { getAnalytics } from 'firebase/analytics'
import { getFirestore, initializeFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyAoNri9CPEcewvmEIX2DPC-uHEMdmETO3E',
  authDomain: 'week7-tanghaotian.firebaseapp.com',
  databaseURL: 'https://week7-tanghaotian-default-rtdb.firebaseio.com',
  projectId: 'week7-tanghaotian',
  storageBucket: 'week7-tanghaotian.firebasestorage.app',
  messagingSenderId: '43871574425',
  appId: '1:43871574425:web:560725e459dc241675db08',
  measurementId: 'G-QBBRLCQ3DC',
}

export const firebaseApp = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)
export const analytics = getAnalytics(firebaseApp)

let firestoreDb

try {
  firestoreDb = initializeFirestore(firebaseApp, {
    experimentalAutoDetectLongPolling: true,
  })
} catch {
  firestoreDb = getFirestore(firebaseApp)
}

export const db = firestoreDb

export const withFirestoreTimeout = (request, actionName) => {
  return Promise.race([
    request,
    new Promise((_, reject) => {
      setTimeout(() => {
        reject(
          new Error(
            `${actionName} timed out. Check Firestore is enabled, rules allow read/write, and the browser console has no Firebase network errors.`,
          ),
        )
      }, 15000)
    }),
  ])
}
