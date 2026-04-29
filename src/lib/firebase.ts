import { initializeApp, type FirebaseApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, type Auth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
}

const hasFirebaseConfig = Object.values(firebaseConfig).every(Boolean)
let app: FirebaseApp | undefined
let auth: Auth | undefined

if (hasFirebaseConfig) {
  app = initializeApp(firebaseConfig)
  auth = getAuth(app)
}

export { app, auth, hasFirebaseConfig }

export async function signInParentWithGoogle() {
  if (!auth) {
    throw new Error('Firebase is not configured. Add VITE_FIREBASE_* variables to enable Google sign-in.')
  }

  const provider = new GoogleAuthProvider()
  return signInWithPopup(auth, provider)
}

export async function signOutParent() {
  if (auth) {
    await signOut(auth)
  }
}
