import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { recordsAPI } from '../../lib/api/records.js'

export const fetchRecords = createAsyncThunk(
  'records/fetchAll',
  async (params, { rejectWithValue }) => {
    try {
      const response = await recordsAPI.getAll(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch records')
    }
  }
)

const initialState = {
  records: [],
  currentRecord: null,
  isLoading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
  },
}

const recordsSlice = createSlice({
  name: 'records',
  initialState,
  reducers: {
    setCurrentRecord: (state, action) => {
      state.currentRecord = action.payload
    },
    clearRecordsError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecords.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchRecords.fulfilled, (state, action) => {
        state.records = action.payload.items || action.payload
        state.pagination = action.payload.pagination || state.pagination
        state.isLoading = false
      })
      .addCase(fetchRecords.rejected, (state, action) => {
        state.error = action.payload
        state.isLoading = false
      })
  },
})

export const { setCurrentRecord, clearRecordsError } = recordsSlice.actions
export default recordsSlice.reducer