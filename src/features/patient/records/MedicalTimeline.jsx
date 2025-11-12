// src/features/patient/records/MedicalTimeline.jsx
export default function MedicalTimeline() {
  return (
    <div className="flex flex-col px-10 py-12 text-white">

      <h1 className="text-4xl font-bold mb-3 
      bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent drop-shadow-lg">
        Medical Timeline
      </h1>

      <p className="text-gray-300 mb-10 text-lg">
        Your medical visits, prescriptions and reports in chronological order.
      </p>

      <div className="w-full max-w-3xl mx-auto bg-[#0d1b2a]/50 border border-white/10
        rounded-3xl shadow-xl p-10 backdrop-blur-xl flex flex-col items-center justify-center">

        <img 
          src="https://cdn-icons-png.flaticon.com/512/2966/2966480.png"
          alt="timeline empty"
          className="w-32 opacity-80 mb-6"
        />

        <h2 className="text-xl font-semibold text-center text-cyan-200 mb-2">
          No Medical History Yet
        </h2>

        <p className="text-gray-400 text-center max-w-sm">
          Once you start booking appointments and adding reports, they will appear here — sorted by date.
        </p>
      </div>

    </div>
  )
}
