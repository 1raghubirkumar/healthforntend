// src/features/patient/prescriptions/PrescriptionList.jsx

export default function PrescriptionList() {
  return (
    <div className="flex flex-col px-10 py-12 text-white">

      <h1 className="text-4xl font-bold mb-3 
      bg-gradient-to-r from-purple-300 to-pink-400 bg-clip-text text-transparent drop-shadow-lg">
        My Prescriptions
      </h1>

      <p className="text-gray-300 mb-10 text-lg">
        View all your prescriptions here.
      </p>

      <div className="w-full max-w-3xl mx-auto bg-[#0d1b2a]/50 border border-white/10
        rounded-3xl shadow-xl p-10 backdrop-blur-xl flex flex-col items-center justify-center">

        <img 
          src="https://cdn-icons-png.flaticon.com/512/2966/2966487.png"
          alt="empty pills"
          className="w-32 opacity-80 mb-6"
        />

        <h2 className="text-xl font-semibold text-center text-purple-300 mb-2">
          No Prescriptions Found
        </h2>

        <p className="text-gray-400 text-center max-w-sm">
          When doctors prescribe you medicines, your prescription history will show up here.
        </p>
      </div>

    </div>
  )
}
