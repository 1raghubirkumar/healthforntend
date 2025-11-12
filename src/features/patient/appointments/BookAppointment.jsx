import { useEffect, useState } from 'react'
import { useAuth } from '../../../lib/auth/useAuth.jsx'
import axios from '../../../lib/axios.js'
import { bookAppointment } from '../../../lib/api/appointments.js'

export default function BookAppointment() {
  const { user } = useAuth()
  const [doctors, setDoctors] = useState([])
  const [doctorId, setDoctorId] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')

  useEffect(() => {
    async function loadDoctors() {
      const res = await axios.get('/doctors')
      setDoctors(res.data.items || res.data || [])
    }
    loadDoctors()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()

    if(!doctorId) return alert("Please select a doctor first!")

    const start = new Date(`${date}T${time}`).toISOString()
    const end = new Date(new Date(start).getTime() + 30 * 60 * 1000).toISOString()

    await bookAppointment({
      doctorId,
      patientId: user.id,
      start,
      end,
    })

    alert('Appointment booked ✅')
  }

  return (
    <div className="flex justify-center items-center min-h-[70vh]">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-6 bg-gradient-to-br from-[#0d1b2a] to-[#1b263b] p-10 rounded-3xl shadow-2xl border border-cyan-500/30"
      >
        <h2 className="text-3xl font-bold text-center text-cyan-300 mb-6">
          Book Appointment
        </h2>

        {/* Doctor select */}
        <div className="flex flex-col space-y-2">
          <label className="text-white font-medium">Select Doctor</label>
          <select
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            required
            className="p-3 rounded-xl bg-[#0b132b]/60 border border-cyan-400/40 text-white focus:ring-2 focus:ring-cyan-300"
          >
            <option value="">Select Doctor</option>
            {doctors.map((d) => (
              <option key={d._id} value={d._id}>
                {d.name || d.fullName || (d.firstName + " " + d.lastName)} — {d.specialization}
              </option>
            ))}
          </select>
        </div>

        {/* DATE */}
        <div className="flex flex-col space-y-2">
          <label className="text-white font-medium">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="p-3 rounded-xl bg-[#0b132b]/60 border border-cyan-400/40 text-white focus:ring-2 focus:ring-cyan-300"
          />
        </div>

        {/* TIME */}
        <div className="flex flex-col space-y-2">
          <label className="text-white font-medium">Time</label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
            className="p-3 rounded-xl bg-[#0b132b]/60 border border-cyan-400/40 text-white focus:ring-2 focus:ring-cyan-300"
          />
        </div>

        <button
          type="submit"
          className="w-full py-4 text-lg font-semibold rounded-xl bg-gradient-to-r 
          from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 
          active:scale-95 transition-all shadow-lg"
        >
          BOOK
        </button>
      </form>
    </div>
  )
}
