import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { prescriptionsAPI } from '../../lib/api/prescriptions.js'

export const fetchPrescriptions = createAsyncThunk(
  'prescriptions/fetchAll',
  async (params, { rejectWithValue }) => {
    try {
      const response = await prescriptionsAPI.getAll(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch prescriptions')
    }
  }
)

const initialState = {
  prescriptions: [],
  currentPrescription: null,
  isLoading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
  },
}

const prescriptionsSlice = createSlice({
  name: 'prescriptions',
  initialState,
  reducers: {
    setCurrentPrescription: (state, action) => {
      state.currentPrescription = action.payload
    },
    clearPrescriptionsError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPrescriptions.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchPrescriptions.fulfilled, (state, action) => {
        state.prescriptions = action.payload.items || action.payload
        state.pagination = action.payload.pagination || state.pagination
        state.isLoading = false
      })
      .addCase(fetchPrescriptions.rejected, (state, action) => {
        state.error = action.payload
        state.isLoading = false
      })
  },
})

export const { setCurrentPrescription, clearPrescriptionsError } = prescriptionsSlice.actions
export default prescriptionsSlice.reducer