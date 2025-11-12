import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "../../../lib/axios.js"; // ✅ Correct path for your architecture

export default function PrescriptionDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ total: 0, today: 0 });
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPrescriptions() {
      try {
        const res = await axios.get("/doctor/prescriptions").catch(() => ({
          data: { items: [] },
        }));

        const items = res?.data?.items || [];

        const today = new Date().toISOString().slice(0, 10);
        const todayCount = items.filter((p) =>
          p.createdAt?.startsWith(today)
        ).length;

        setStats({
          total: items.length,
          today: todayCount,
        });
        setPrescriptions(items);
      } catch (err) {
        console.error("Error loading prescriptions:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchPrescriptions();
  }, []);

  return (
    <motion.div
      className="p-8 space-y-8"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">🧾 Prescription Center</h2>
          <p className="text-gray-400 mt-1">
            Manage, create, and review prescriptions.
          </p>
        </div>

        <button
          onClick={() => navigate("/doctor/prescriptions/create")}
          className="px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-cyan-400 to-teal-500 text-black hover:scale-105 transition-all"
        >
          + New Prescription
        </button>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        <motion.div
          className="glass-card p-6 rounded-2xl shadow-lg border border-cyan-400/30"
          whileHover={{ scale: 1.03 }}
        >
          <p className="text-gray-400 text-sm">Total Prescriptions</p>
          <h3 className="text-3xl font-bold text-cyan-400 mt-1">
            {stats.total}
          </h3>
        </motion.div>

        <motion.div
          className="glass-card p-6 rounded-2xl shadow-lg border border-teal-400/30"
          whileHover={{ scale: 1.03 }}
        >
          <p className="text-gray-400 text-sm">Prescriptions Today</p>
          <h3 className="text-3xl font-bold text-teal-400 mt-1">
            {stats.today}
          </h3>
        </motion.div>
      </div>

      {/* Prescription List */}
      <div className="glass-card rounded-2xl overflow-hidden mt-6 border border-cyan-500/20">
        <div className="p-4 bg-cyan-500/10 border-b border-cyan-500/20">
          <h4 className="text-lg font-semibold text-cyan-300">
            Recent Prescriptions
          </h4>
        </div>

        {loading ? (
          <div className="p-6 text-gray-400">Loading prescriptions...</div>
        ) : prescriptions.length === 0 ? (
          <div className="p-6 text-gray-500 text-center">
            No prescriptions yet. Click “+ New Prescription” to start.
          </div>
        ) : (
          <table className="w-full text-sm text-left text-gray-300">
            <thead className="bg-cyan-500/10 text-cyan-300 uppercase text-xs">
              <tr>
                <th className="px-6 py-3">Patient</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Medicines</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {prescriptions.map((p) => (
                <motion.tr
                  key={p._id || Math.random()}
                  whileHover={{ backgroundColor: "rgba(0,255,255,0.05)" }}
                  className="border-b border-cyan-500/10"
                >
                  <td className="px-6 py-3">{p.patientName || "Unknown"}</td>
                  <td className="px-6 py-3">
                    {p.createdAt
                      ? new Date(p.createdAt).toLocaleDateString()
                      : "—"}
                  </td>
                  <td className="px-6 py-3">{p.medicines?.length || 0}</td>
                  <td className="px-6 py-3 text-right">
                    <button
                      onClick={() =>
                        navigate(`/doctor/prescriptions/qr/${p._id}`)
                      }
                      className="text-cyan-400 hover:text-white transition"
                    >
                      View QR →
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </motion.div>
  );
}
