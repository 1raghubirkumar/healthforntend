import { Link } from 'react-router-dom'

const features = [
  {
    title: 'Smart Appointments',
    desc: 'Book, reschedule, and get smart recommendations based on doctor availability.',
    iconBg: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Unified Records',
    desc: 'Access your medical timeline, documents, and prescriptions securely, anytime.',
    iconBg: 'from-indigo-500 to-purple-500',
  },
  {
    title: 'Real-time Notifications',
    desc: 'Stay informed on appointment updates, new prescriptions, and health insights.',
    iconBg: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Telemedicine Ready',
    desc: 'Join secure HD video consultations with a single click from any device.',
    iconBg: 'from-pink-500 to-rose-500',
  },
]

const ForPatients = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-white">
      <div className="container mx-auto px-4 py-16">
        {/* Hero */}
        <section className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
            Designed for Patients
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Manage appointments, health records, and prescriptions in a single, secure place.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/auth/register/patient" className="btn btn-primary btn-lg">
              Create your patient account
            </Link>
            <Link to="/auth/login" className="btn btn-outline btn-lg">
              I already have an account
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <div key={i} className="card card-hover">
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.iconBg} mb-4 shadow-md`}
              />
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-gray-600">{f.desc}</p>
            </div>
          ))}
        </section>

        {/* CTA */}
        <section className="mt-16 card text-center">
          <h2 className="text-2xl font-bold">Take control of your healthcare journey</h2>
          <p className="mt-2 text-gray-600">
            Health Sync gives you the tools and insights to make informed decisions.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/auth/register/patient" className="btn btn-primary btn-lg">
              Get started free
            </Link>
            <Link to="/about" className="btn btn-outline btn-lg">
              Learn more
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ForPatients