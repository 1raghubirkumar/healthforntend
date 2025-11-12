import { createContext, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { initializeAuth, setUser } from '../../store/slices/auth.slice.js'
import { fetchUserProfile } from '../../store/slices/user.slice.js'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const dispatch = useDispatch()
  const { user, isAuthenticated, isLoading } = useSelector((state) => state.auth)
  const [hasInitialized, setHasInitialized] = useState(false)

  useEffect(() => {
    if (!hasInitialized) {
      // Initialize auth state on app load
      dispatch(initializeAuth())
      setHasInitialized(true)

      // If we have a token, try to fetch user profile
      const token = localStorage.getItem('accessToken')
      if (token) {
        dispatch(fetchUserProfile())
          .unwrap()
          .then((profile) => {
            dispatch(setUser(profile))
          })
          .catch(() => {
            // Token might be invalid, clear it
            localStorage.removeItem('accessToken')
          })
      }
    }
  }, [dispatch, hasInitialized])

  // NOTE: Removed automatic role-based redirects so the root path ('/') stays on Home.
  // If you want role redirects later, reintroduce navigation logic here.

  const value = {
    user,
    isAuthenticated,
    isLoading,
  }

  return (
    <AuthContext.Provider value={value}>
      {isLoading && !hasInitialized ? (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  )
}