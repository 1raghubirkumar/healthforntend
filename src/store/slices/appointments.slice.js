import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as appointmentsAPI from '../../lib/api/appointments.js'



export const fetchAppointments = createAsyncThunk(
  'appointments/fetchAll',
  async (params, { rejectWithValue }) => {
    try {
      const data = await appointmentsAPI.getAppointments(params)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch appointments')
    }
  }
)

export const createAppointment = createAsyncThunk(
  'appointments/create',
  async (appointmentData, { rejectWithValue }) => {
    try {
      const data = await appointmentsAPI.bookAppointment(appointmentData)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to create appointment')
    }
  }
)

const initialState = {
  appointments: [],
  currentAppointment: null,
  isLoading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
  },
}

const appointmentsSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {
    setCurrentAppointment: (state, action) => {
      state.currentAppointment = action.payload
    },
    clearAppointmentsError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAppointments.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchAppointments.fulfilled, (state, action) => {
        state.appointments = action.payload.items || action.payload
        state.pagination = action.payload.pagination || state.pagination
        state.isLoading = false
      })
      .addCase(fetchAppointments.rejected, (state, action) => {
        state.error = action.payload
        state.isLoading = false
      })
      .addCase(createAppointment.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(createAppointment.fulfilled, (state, action) => {
        state.appointments.unshift(action.payload)
        state.isLoading = false
      })
      .addCase(createAppointment.rejected, (state, action) => {
        state.error = action.payload
        state.isLoading = false
      })
  },
})

export const { setCurrentAppointment, clearAppointmentsError } = appointmentsSlice.actions
export default appointmentsSlice.reducer