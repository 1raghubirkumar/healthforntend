import instance from "../../../lib/axios";

export async function getAvailability() {
  const res = await instance.get("/availability/doctor/availability");
  return res.data;
}

export async function addAvailability(payload) {
  const res = await instance.post("/availability/doctor/availability", payload);
  return res.data;
}

export async function deleteAvailability(id) {
  const res = await instance.delete(`/availability/doctor/availability/${id}`);
  return res.data;
}
