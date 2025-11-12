import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { authAPI } from '../../lib/api/auth.js'
import { fetchUserProfile } from './user.slice.js'

// Async thunks
export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await authAPI.login({ email, password })
      localStorage.setItem('accessToken', response.data.accessToken)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Login failed')
    }
  }
)

export const registerPatient = createAsyncThunk(
  'auth/registerPatient',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await authAPI.registerPatient(userData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Registration failed')
    }
  }
)

export const registerDoctor = createAsyncThunk(
  'auth/registerDoctor',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await authAPI.registerDoctor(userData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Registration failed')
    }
  }
)

export const refreshToken = createAsyncThunk(
  'auth/refresh',
  async (_, { rejectWithValue }) => {
    try {
      const response = await authAPI.refresh()
      localStorage.setItem('accessToken', response.data.accessToken)
      return response.data
    } catch (error) {
      return rejectWithValue('Token refresh failed')
    }
  }
)

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await authAPI.logout()
      localStorage.removeItem('accessToken')
      return null
    } catch (error) {
      localStorage.removeItem('accessToken')
      return rejectWithValue('Logout failed')
    }
  }
)

const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
  mfaRequired: false,
  mfaSetup: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload
      state.isAuthenticated = !!action.payload
      state.isLoading = false
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    clearError: (state) => {
      state.error = null
    },
    setMfaRequired: (state, action) => {
      state.mfaRequired = action.payload
    },
    setMfaSetup: (state, action) => {
      state.mfaSetup = action.payload
    },
    initializeAuth: (state) => {
      const token = localStorage.getItem('accessToken')
      if (token) {
        // Token exists, mark as authenticated but user data will be fetched separately
        state.isAuthenticated = true
        // Keep isLoading true until user data is fetched
      } else {
        // No token, mark as not authenticated and stop loading
        state.isAuthenticated = false
        state.user = null
        state.isLoading = false
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload.user
        state.isAuthenticated = true
        state.isLoading = false
        state.mfaRequired = false
      })
      .addCase(loginUser.rejected, (state, action) => {
        const msg =
          typeof action.payload === 'string'
            ? action.payload
            : action.payload?.error || String(action.payload || 'Login failed')
        state.error = msg
        state.isLoading = false
        if (msg.toLowerCase().includes('mfa')) {
          state.mfaRequired = true
        }
      })
      .addCase(registerPatient.fulfilled, (state, _action) => {
        // Do not auto-login on registration. Keep user unauthenticated.
        state.user = null
        state.isAuthenticated = false
        state.isLoading = false
      })
      .addCase(registerDoctor.fulfilled, (state, _action) => {
        // Do not auto-login on registration. Keep user unauthenticated.
        state.user = null
        state.isAuthenticated = false
        state.isLoading = false
      })
      .addCase(refreshToken.fulfilled, (state, action) => {
        state.user = action.payload.user
        state.isAuthenticated = true
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null
        state.isAuthenticated = false
        state.mfaRequired = false
        state.mfaSetup = null
      })
      // Make logout responsive even if the API call fails
      .addCase(logoutUser.rejected, (state) => {
        state.user = null
        state.isAuthenticated = false
        state.mfaRequired = false
        state.mfaSetup = null
      })
      // Handle user profile fetch from user.slice
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.user = action.payload
        state.isLoading = false
      })
      .addCase(fetchUserProfile.rejected, (state) => {
        // Profile fetch failed, clear auth state
        state.user = null
        state.isAuthenticated = false
        state.isLoading = false
      })
  },
})

export const {
  setUser,
  setLoading,
  setError,
  clearError,
  setMfaRequired,
  setMfaSetup,
  initializeAuth,
} = authSlice.actions

export default authSlice.reducer