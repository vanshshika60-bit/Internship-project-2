import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('mathvision_user')
    if (saved) {
      setUser(JSON.parse(saved))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const mockUser = {
      id: '1',
      name: email.split('@')[0],
      email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      joinDate: new Date().toISOString(),
      stats: {
        visualizationsCreated: 0,
        topicsExplored: 0,
        practiceCompleted: 0,
        accuracy: 0,
      }
    }
    setUser(mockUser)
    localStorage.setItem('mathvision_user', JSON.stringify(mockUser))
    return mockUser
  }

  const register = async (name, email, password) => {
    const mockUser = {
      id: Date.now().toString(),
      name,
      email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      joinDate: new Date().toISOString(),
      stats: {
        visualizationsCreated: 0,
        topicsExplored: 0,
        practiceCompleted: 0,
        accuracy: 0,
      }
    }
    setUser(mockUser)
    localStorage.setItem('mathvision_user', JSON.stringify(mockUser))
    return mockUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('mathvision_user')
  }

  const updateStats = (updates) => {
    if (!user) return
    const updatedUser = {
      ...user,
      stats: { ...user.stats, ...updates }
    }
    setUser(updatedUser)
    localStorage.setItem('mathvision_user', JSON.stringify(updatedUser))
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateStats }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
