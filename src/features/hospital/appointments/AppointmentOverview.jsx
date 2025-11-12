// frontend/src/features/patient/appointments/AppointmentOverview.jsx
import { Link } from "react-router-dom"
import HoloHeading from "../../../components/ui/HoloHeading.jsx"
import NeonDivider from "../../../components/ui/NeonDivider.jsx"

const Card = ({ to, title, desc }) => (
  <Link
    to={to}
    className="glass-card-interactive glass-card-elevated w-full max-w-xl mx-auto p-10 text-center hover:scale-[1.02] transition transform"
  >
    <h2 className="text-2xl font-bold mb-2">{title}</h2>
    <p className="text-sm opacity-80">{desc}</p>
  </Link>
)

const AppointmentOverview = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-14 py-14">
      <div className="text-center">
        <HoloHeading level={2}>Appointments</HoloHeading>
        <NeonDivider className="mt-3" />
      </div>

      <div className="flex flex-col gap-6 w-full px-4">
        <Card
          to="/patient/appointments/book"
          title="Book Appointment"
          desc="Find a doctor & schedule a consultation."
        />

        <Card
          to="/patient/appointments/list"
          title="View All Appointments"
          desc="See all your booked appointments & history."
        />
      </div>
    </div>
  )
}

export default AppointmentOverview
