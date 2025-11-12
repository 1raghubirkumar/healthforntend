import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/auth.slice.js'
import userReducer from './slices/user.slice.js'
import appointmentsReducer from './slices/appointments.slice.js'
import recordsReducer from './slices/records.slice.js'
import prescriptionsReducer from './slices/prescriptions.slice.js'
import notificationsReducer from './slices/notifications.slice.js'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    appointments: appointmentsReducer,
    records: recordsReducer,
    prescriptions: prescriptionsReducer,
    notifications: notificationsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
  // Vite exposes env via import.meta, not process.env
  devTools: import.meta.env.MODE !== 'production',
})

export default store