const Pricing = () => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <section className="py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-600">Pricing</h1>
        <p className="text-gray-700 text-lg mb-10">Choose the right plan for your organization or practice. All plans include secure authentication and access to role-based dashboards.</p>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="card">
            <h3 className="text-xl font-semibold mb-2">Patient</h3>
            <p className="text-4xl font-extrabold mb-2">Free</p>
            <p className="text-gray-600 mb-4">For individuals managing their health.</p>
            <ul className="list-disc pl-5 text-gray-700 space-y-2 mb-6">
              <li>Appointments and reminders</li>
              <li>Access records and prescriptions</li>
              <li>Notifications</li>
            </ul>
            <button className="btn btn--primary w-full">Get Started</button>
          </div>
          <div className="card">
            <h3 className="text-xl font-semibold mb-2">Doctor</h3>
            <p className="text-4xl font-extrabold mb-2">$19<span className="text-base font-semibold">/mo</span></p>
            <p className="text-gray-600 mb-4">For healthcare providers.</p>
            <ul className="list-disc pl-5 text-gray-700 space-y-2 mb-6">
              <li>Scheduling and slots</li>
              <li>Prescriptions and records access</li>
              <li>Telemedicine tools</li>
            </ul>
            <button className="btn btn--primary w-full">Start Trial</button>
          </div>
          <div className="card">
            <h3 className="text-xl font-semibold mb-2">Hospital</h3>
            <p className="text-4xl font-extrabold mb-2">Custom</p>
            <p className="text-gray-600 mb-4">For hospitals and large clinics.</p>
            <ul className="list-disc pl-5 text-gray-700 space-y-2 mb-6">
              <li>Department and provider management</li>
              <li>Capacity overview and analytics</li>
              <li>Custom integrations</li>
            </ul>
            <button className="btn btn--secondary w-full">Contact Sales</button>
          </div>
        </div>
      </div>
    </section>
  </div>
)

export default Pricing