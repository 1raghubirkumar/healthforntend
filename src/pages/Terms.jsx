const Terms = () => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <section className="py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-600">Terms of Service</h1>
        <p className="text-gray-700 mb-6">By using Health Sync, you agree to the following terms. Please read them carefully.</p>
        <div className="bg-white border rounded-lg p-6 space-y-4">
          <div>
            <h3 className="font-semibold mb-1">Use of Service</h3>
            <p className="text-gray-600 text-sm">You agree to use Health Sync in compliance with applicable laws and our acceptable use policies.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Accounts</h3>
            <p className="text-gray-600 text-sm">Keep your credentials secure and notify us of any unauthorized access to your account.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Liability</h3>
            <p className="text-gray-600 text-sm">Health Sync is provided as-is and as-available. We limit our liability to the maximum extent permitted by law.</p>
          </div>
        </div>
      </div>
    </section>
  </div>
)

export default Terms