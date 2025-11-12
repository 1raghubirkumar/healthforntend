import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { userAPI } from '../../lib/api/user.js'

export const fetchUserProfile = createAsyncThunk(
  'user/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      const response = await userAPI.getMe()
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch profile')
    }
  }
)

export const updateUserProfile = createAsyncThunk(
  'user/updateProfile',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await userAPI.updateProfile(userData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to update profile')
    }
  }
)

const initialState = {
  profile: null,
  isLoading: false,
  error: null,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    clearUserError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.profile = action.payload
        state.isLoading = false
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.error = action.payload
        state.isLoading = false
      })
      .addCase(updateUserProfile.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.profile = action.payload
        state.isLoading = false
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.error = action.payload
        state.isLoading = false
      })
  },
})

export const { clearUserError } = userSlice.actions
export default userSlice.reducer