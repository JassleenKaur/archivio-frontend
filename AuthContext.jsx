
import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('archivioCurrentUser')) || null
    } catch {
      return null
    }
  })

  function login(userData, token) {
    const authenticatedUser = { ...userData, token }

    localStorage.setItem(
      'archivioCurrentUser',
      JSON.stringify(authenticatedUser)
    )

    setUser(authenticatedUser)
  }

  function logout() {
    localStorage.removeItem('archivioCurrentUser')
    setUser(null)
  }

  function updateUser(updatedUser) {
    const authenticatedUser = {
      ...updatedUser,
      token: user?.token
    }

    localStorage.setItem(
      'archivioCurrentUser',
      JSON.stringify(authenticatedUser)
    )

    setUser(authenticatedUser)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
