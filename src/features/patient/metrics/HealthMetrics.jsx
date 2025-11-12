// src/features/patient/metrics/HealthMetrics.jsx

export default function HealthMetrics() {
  return (
    <div className="flex flex-col px-10 py-14 text-white">

      <h1 className="text-4xl font-bold mb-3
      bg-gradient-to-r from-cyan-300 to-teal-400 bg-clip-text text-transparent drop-shadow-lg">
        Health Metrics
      </h1>

      <p className="text-gray-300 mb-10 text-lg">
        Track your health metrics.
      </p>

      <div className="w-full max-w-3xl mx-auto bg-[#0d1b2a]/50 border border-white/10
        rounded-3xl shadow-xl p-10 backdrop-blur-xl flex flex-col items-center justify-center">

        <img 
          src="https://cdn-icons-png.flaticon.com/512/747/747376.png"
          alt="metrics"
          className="w-32 opacity-80 mb-6"
        />

        <h2 className="text-xl font-semibold text-center text-cyan-300 mb-2">
          No Metrics Available Yet
        </h2>

        <p className="text-gray-400 text-center max-w-sm">
          Once you start recording your vitals and health data,  
          you’ll see weekly and monthly trends right here.
        </p>
      </div>

    </div>
  )
}
