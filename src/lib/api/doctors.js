import axios from '../axios.js';

export async function getDoctors(specialization) {
  const res = await axios.get('/doctors', {
    params: specialization ? { specialization } : {}
  });
  return res.data.items || res.data || [];
}
