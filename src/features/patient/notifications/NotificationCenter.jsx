// src/features/patient/notifications/NotificationCenter.jsx

export default function NotificationCenter() {

  return (
    <div className="flex flex-col px-10 py-14 text-white">

      <h1 className="text-4xl font-bold mb-3
      bg-gradient-to-r from-purple-300 to-pink-400 bg-clip-text text-transparent drop-shadow-lg">
        Notifications
      </h1>

      <p className="text-gray-300 mb-10 text-lg">
        Your notifications and alerts.
      </p>

      <div className="w-full max-w-3xl mx-auto bg-[#1b263b]/50 border border-white/10
        rounded-3xl shadow-xl p-10 backdrop-blur-xl flex flex-col items-center justify-center">

        <img 
          src="https://cdn-icons-png.flaticon.com/512/1827/1827279.png"
          alt="notification bell"
          className="w-32 opacity-80 mb-6"
        />

        <h2 className="text-xl font-semibold text-center text-purple-300 mb-2">
          No Notifications Yet
        </h2>

        <p className="text-gray-400 text-center max-w-sm">
          When doctors send prescriptions, reminders, or queue updates —
          you’ll see them here.
        </p>
      </div>

    </div>
  )
}
