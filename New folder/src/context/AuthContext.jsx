import { createContext, useContext, useEffect, useState } from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
} from 'firebase/auth'
import { auth } from '../firebase'

const AuthContext = createContext(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

const ADMIN_EMAILS = import.meta.env.VITE_ADMIN_EMAILS
  ? import.meta.env.VITE_ADMIN_EMAILS.split(',').map((e) => e.trim())
  : []

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!auth) {
      setLoading(false)
      return
    }
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const isAdmin = ADMIN_EMAILS.includes(firebaseUser.email)
        setUser({ ...firebaseUser, isAdmin })
      } else {
        setUser(null)
      }
      setLoading(false)
    })
    return () => unsub()
  }, [])

  const signIn = (email, password) =>
    auth ? signInWithEmailAndPassword(auth, email, password) : Promise.reject(new Error('Firebase not configured'))

  const signUp = (email, password) =>
    auth ? createUserWithEmailAndPassword(auth, email, password) : Promise.reject(new Error('Firebase not configured'))

  const signOut = () => (auth ? firebaseSignOut(auth) : Promise.resolve())

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
    isAdmin: user?.isAdmin ?? false,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
