import { useEffect, useRef } from 'react'
import socketClient from '../lib/socket/socketClient.js'
import { useAuth } from '../lib/auth/useAuth.jsx'

const useSocket = () => {
  const { user } = useAuth()
  const socketRef = useRef(null)

  useEffect(() => {
    if (user && !socketRef.current) {
      const token = localStorage.getItem('accessToken')
      if (token) {
        socketRef.current = socketClient.connect(token)

        // Subscribe to user-specific notifications
        socketClient.subscribeToNotifications(user.id)
      }
    }

    return () => {
      if (socketRef.current) {
        socketClient.disconnect()
        socketRef.current = null
      }
    }
  }, [user])

  const emit = (event, data) => {
    if (socketRef.current) {
      socketClient.emit(event, data)
    }
  }

  const on = (event, callback) => {
    if (socketRef.current) {
      socketClient.on(event, callback)
    }
  }

  const off = (event) => {
    if (socketRef.current) {
      socketClient.off(event)
    }
  }

  return {
    socket: socketRef.current,
    isConnected: socketClient.isConnected,
    emit,
    on,
    off,
    joinRoom: socketClient.joinRoom.bind(socketClient),
    leaveRoom: socketClient.leaveRoom.bind(socketClient),
    sendMessage: socketClient.sendMessage.bind(socketClient),
    joinVideoRoom: socketClient.joinVideoRoom.bind(socketClient),
    leaveVideoRoom: socketClient.leaveVideoRoom.bind(socketClient),
    sendVideoSignal: socketClient.sendVideoSignal.bind(socketClient),
    subscribeToQueue: socketClient.subscribeToQueue.bind(socketClient),
  }
}

export default useSocket