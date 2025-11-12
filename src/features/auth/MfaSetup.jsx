import React from 'react'


const MfaSetup = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="glass-panel max-w-md w-full p-8 text-center">
        <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
          MFA Setup
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Set up multi-factor authentication.
        </p>
      </div>
    </div>
  )
}

export default MfaSetup
