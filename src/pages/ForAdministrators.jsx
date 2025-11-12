import { Link } from 'react-router-dom'

const features = [
  {
    title: 'User Management',
    desc: 'Onboard, manage roles (patient/doctor/admin), and enforce MFA policies.',
    iconBg: 'from-purple-500 to-indigo-500',
  },
  {
    title: 'Audit & Compliance',
    desc: 'Full audit trails for sensitive actions with export-ready logs.',
    iconBg: 'from-amber-500 to-orange-500',
  },
  {
    title: 'System Health',
    desc: 'Live metrics for API performance, queues, and background jobs.',
    iconBg: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Security Controls',
    desc: 'Rate limits, IP allowlists, and organization-wide configuration.',
    iconBg: 'from-rose-500 to-pink-500',
  },
]

const ForAdministrators = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-black-50 to-white">
      <div className="container mx-auto px-4 py-16">
        {/* Hero */}
        <section className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600">
            Built for Administrators
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Configure your organization, manage users, and keep the platform healthy and secure.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/auth/login" className="btn btn-primary btn-lg">
              Sign in to Admin
            </Link>
            <Link to="/about" className="btn btn-outline btn-lg">
              Learn more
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
          <h2 className="text-2xl font-bold">Operate with confidence</h2>
          <p className="mt-2 text-gray-600">
            Visibility, security, and control for your healthcare organization.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/admin/metrics" className="btn btn-primary btn-lg">
              View system metrics
            </Link>
            <Link to="/admin/audit" className="btn btn-outline btn-lg">
              Review audit logs
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ForAdministrators