const Privacy = () => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <section className="py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-600">Privacy Policy</h1>
        <p className="text-gray-700 mb-6">We take your privacy seriously. This page explains what data we collect, how we use it, and how we keep it secure.</p>
        <div className="bg-white border rounded-lg p-6 space-y-4">
          <div>
            <h3 className="font-semibold mb-1">Information We Collect</h3>
            <p className="text-gray-600 text-sm">Account details, usage information, and content you submit when using Health Sync.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">How We Use Information</h3>
            <p className="text-gray-600 text-sm">To provide and improve services, maintain security, and comply with legal obligations.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Security</h3>
            <p className="text-gray-600 text-sm">We employ industry-standard safeguards, encryption, and access controls to protect your data.</p>
          </div>
        </div>
      </div>
    </section>
  </div>
)

export default Privacy