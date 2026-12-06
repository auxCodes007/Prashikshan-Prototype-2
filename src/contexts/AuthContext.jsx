import React, { createContext, useContext, useState, useEffect } from 'react'
import { BRAND } from '../config/brand'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  // Read the stored user synchronously so route guards do not bounce a refreshed page to "/".
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem(BRAND.storageKey)
    if (!storedUser) return null
    try {
      return JSON.parse(storedUser)
    } catch (error) {
      console.error('Error parsing stored user data:', error)
      localStorage.removeItem(BRAND.storageKey)
      return null
    }
  })
  const [isLoading, setIsLoading] = useState(false)

  const login = (userData) => {
    const userWithId = {
      ...userData,
      id: Date.now().toString(),
      loginTime: new Date().toISOString()
    }
    setUser(userWithId)
    localStorage.setItem(BRAND.storageKey, JSON.stringify(userWithId))
    console.log('User logged in:', userWithId)
    return { success: true, user: userWithId }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(BRAND.storageKey)
    console.log('User logged out')
  }

  const isLoggedIn = () => !!user

  const hasRole = (role) => user?.role === role

  const value = {
    user,
    login,
    logout,
    isLoggedIn,
    hasRole,
    isLoading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}