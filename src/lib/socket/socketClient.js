import { io } from 'socket.io-client'

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000'

class SocketClient {
  constructor() {
    this.socket = null
    this.isConnected = false
    this.listeners = new Map()
  }

  connect(token) {
    if (this.socket?.connected) {
      return this.socket
    }

    this.socket = io(SOCKET_URL, {
      auth: {
        token,
      },
      transports: ['websocket', 'polling'],
    })

    this.socket.on('connect', () => {
      this.isConnected = true
      console.log('Socket connected')
    })

    this.socket.on('disconnect', () => {
      this.isConnected = false
      console.log('Socket disconnected')
    })

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error)
    })

    return this.socket
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
      this.isConnected = false
    }
  }

  // Generic event listeners
  on(event, callback) {
    if (this.socket) {
      this.socket.on(event, callback)
      this.listeners.set(event, callback)
    }
  }

  off(event) {
    if (this.socket) {
      this.socket.off(event)
      this.listeners.delete(event)
    }
  }

  emit(event, data) {
    if (this.socket) {
      this.socket.emit(event, data)
    }
  }

  // Specific methods for common events
  joinRoom(roomId) {
    this.emit('join-room', { roomId })
  }

  leaveRoom(roomId) {
    this.emit('leave-room', { roomId })
  }

  sendMessage(roomId, message) {
    this.emit('send-message', { roomId, message })
  }

  // Telemedicine specific
  joinVideoRoom(roomId) {
    this.emit('join-video-room', { roomId })
  }

  leaveVideoRoom(roomId) {
    this.emit('leave-video-room', { roomId })
  }

  sendVideoSignal(roomId, signal) {
    this.emit('video-signal', { roomId, signal })
  }

  // Notifications
  subscribeToNotifications(userId) {
    this.emit('subscribe-notifications', { userId })
  }

  // Queue status
  subscribeToQueue(doctorId) {
    this.emit('subscribe-queue', { doctorId })
  }
}

export const socketClient = new SocketClient()
export default socketClient