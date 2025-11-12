// frontend/src/lib/api/appointments.js
import axios from '../axios.js'; // <-- your global axios instance

export async function bookAppointment({ doctorId, patientId, start, end, reason, notes }) {
  const res = await axios.post('/appointments', {
    doctorId,
    patientId,
    start,
    end,
    reason,
    notes,
  });
  return res.data;
}

export async function getAppointments(params = {}) {
  const res = await axios.get('/appointments', { params });
  return res.data;
}

export async function getDoctorSlots(doctorId, dateISO) {
  const res = await axios.get(`/appointments/doctor/${doctorId}/slots`, {
    params: { date: dateISO },
  });
  return res.data.items;
}
