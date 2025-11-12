import { Link } from "react-router-dom"
import HoloHeading from "../../../components/ui/HoloHeading.jsx"

export default function AppointmentIndex() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">

      <HoloHeading level={1} className="mb-14">
        Appointments
      </HoloHeading>

      <div className="flex flex-col space-y-8 w-full max-w-md">

        <Link
          to="/patient/appointments/book"
          className="w-full py-7 rounded-3xl bg-gradient-to-br from-emerald-500/60 to-cyan-500/60
                     backdrop-blur-xl border border-white/10 shadow-2xl
                     text-center text-2xl font-semibold tracking-wide text-white
                     hover:scale-[1.06] hover:border-white/20 transition-all"
        >
          ➕ Book Appointment
        </Link>

        <Link
          to="/patient/appointments/list"
          className="w-full py-7 rounded-3xl bg-gradient-to-br from-purple-600/60 to-violet-600/60
                     backdrop-blur-xl border border-white/10 shadow-2xl
                     text-center text-2xl font-semibold tracking-wide text-white
                     hover:scale-[1.06] hover:border-white/20 transition-all"
        >
          📋 View Appointments
        </Link>

      </div>
    </div>
  )
}
