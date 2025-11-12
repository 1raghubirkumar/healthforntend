import { Link } from 'react-router-dom'

const features = [
  {
    title: 'Schedule & Availability',
    desc: 'Publish availability, manage slots, and reduce no-shows with smart reminders.',
    iconBg: 'from-indigo-500 to-blue-500',
  },
  {
    title: 'Patient Insights',
    desc: 'Instant access to summarized timelines, records, and prescriptions.',
    iconBg: 'from-sky-500 to-cyan-500',
  },
  {
    title: 'E-Prescriptions',
    desc: 'Create secure digital prescriptions with QR verification and status tracking.',
    iconBg: 'from-violet-500 to-fuchsia-500',
  },
  {
    title: 'Telemedicine',
    desc: 'HD video consults with low-latency signaling and device pre-check.',
    iconBg: 'from-emerald-500 to-teal-500',
  },
]

const ForDoctors = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-white">
      <div className="container mx-auto px-4 py-16">
        {/* Hero */}
        <section className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600">
            Built for Clinicians
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Streamline your practice with modern scheduling, records, and e-prescriptions.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/auth/register/doctor" className="btn btn-primary btn-lg">
              Join as a Doctor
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
          <h2 className="text-2xl font-bold">Deliver exceptional care</h2>
          <p className="mt-2 text-gray-600">
            Focus on patients while Health Sync handles the workflow.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/auth/register/doctor" className="btn btn-primary btn-lg">
              Start now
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

export default ForDoctors