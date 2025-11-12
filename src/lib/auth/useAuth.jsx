import { useContext } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AuthContext } from './authProvider.jsx'
import { loginUser, registerPatient, registerDoctor, logoutUser, refreshToken } from '../../store/slices/auth.slice.js'

export const useAuth = () => {
  const context = useContext(AuthContext)
  const dispatch = useDispatch()
  const { user, isAuthenticated, isLoading, error, mfaRequired } = useSelector((state) => state.auth)

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  const login = async (credentials) => {
    return dispatch(loginUser(credentials)).unwrap()
  }

  const register = async (userData, type = 'patient') => {
    if (type === 'doctor') {
      return dispatch(registerDoctor(userData)).unwrap()
    }
    return dispatch(registerPatient(userData)).unwrap()
  }

  const logout = async () => {
    return dispatch(logoutUser()).unwrap()
  }

  const refresh = async () => {
    return dispatch(refreshToken()).unwrap()
  }

  return {
    ...context,
    user,
    isAuthenticated,
    isLoading,
    error,
    mfaRequired,
    login,
    register,
    logout,
    refresh,
  }
}


// src/lib/auth/useAuth.js
// import { createContext, useContext, useEffect, useState } from 'react'
// import axios from 'axios'

// const AuthContext = createContext(null)

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null)
//   const [token, setToken] = useState(null)

//   // ✅ Restore session on reload
//   useEffect(() => {
//     const savedUser = localStorage.getItem('user')
//     const savedToken = localStorage.getItem('token')
//     if (savedUser && savedToken) {
//       setUser(JSON.parse(savedUser))
//       setToken(savedToken)
//     }
//   }, [])

//   // ✅ Login function
//   const login = async (credentials) => {
//     const res = await axios.post('/api/auth/login', credentials)
//     const { token, user } = res.data
//     setUser(user)
//     setToken(token)
//     localStorage.setItem('user', JSON.stringify(user))
//     localStorage.setItem('token', token)
//     return { user, token }
//   }

//   // ✅ Logout function
//   const logout = () => {
//     setUser(null)
//     setToken(null)
//     localStorage.removeItem('user')
//     localStorage.removeItem('token')
//   }

//   return (
//     <AuthContext.Provider value={{ user, token, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   )
// }

// export const useAuth = () => useContext(AuthContext)
