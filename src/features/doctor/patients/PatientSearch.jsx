// frontend/src/features/doctor/patients/PatientSearch.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "../../../lib/axios.js";

export default function PatientSearch() {
  const [patients, setPatients] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  // Fetch all patients
  useEffect(() => {
    const loadPatients = async () => {
      try {
        // Base URL already includes /api/v1, and auth header is added by interceptor
        const res = await axios.get("/patients");
        setPatients(res.data.items || res.data || []);
        setFiltered(res.data.items || res.data || []);
      } catch (err) {
        console.error("Failed to load patients:", err);
      } finally {
        setLoading(false);
      }
    };
    loadPatients();
  }, []);

  // Search filter
  useEffect(() => {
    const q = query.toLowerCase();
    const f = patients.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.gender?.toLowerCase().includes(q) ||
        p.bloodGroup?.toLowerCase().includes(q)
    );
    setFiltered(f);
  }, [query, patients]);

  // Stats
  const total = patients.length;
  const today = patients.filter((p) => {
    const created = new Date(p.createdAt);
    return created.toDateString() === new Date().toDateString();
  }).length;

  return (
    <motion.div
      className="p-8 container mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
          Patient Search
        </h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Search and manage your patients efficiently.
        </p>
      </div>

      {/* Quick Stats */}
      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="glass-card p-5 text-center">
          <h3 className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Total Patients
          </h3>
          <p className="text-3xl font-bold" style={{ color: "var(--primary-cyan)" }}>
            {total}
          </p>
        </div>
        <div className="glass-card p-5 text-center">
          <h3 className="text-sm" style={{ color: "var(--text-secondary)" }}>
            New Patients Today
          </h3>
          <p className="text-3xl font-bold" style={{ color: "var(--accent-teal)" }}>
            {today}
          </p>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div
        className="mb-8 flex items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <input
          type="text"
          placeholder="Search by name, gender, or blood group..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full glass-input px-4 py-3 rounded-lg"
        />
      </motion.div>

      {/* Patient List */}
      {loading ? (
        <div className="text-center py-8" style={{ color: "var(--text-secondary)" }}>
          Loading patients...
        </div>
      ) : filtered.length > 0 ? (
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {filtered.map((p, index) => (
            <motion.div
              key={p._id || index}
              className="glass-card p-5 hover:scale-[1.03] transition-transform cursor-pointer"
              onClick={() => navigate(`/doctor/patients/${p._id}`)}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <h3 className="text-lg font-semibold mb-1" style={{ color: "var(--text-primary)" }}>
                {p.name || "Unnamed Patient"}
              </h3>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                Gender: {p.gender || "N/A"}
              </p>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                Blood Group: {p.bloodGroup || "Unknown"}
              </p>
              {p.address?.city && (
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  City: {p.address.city}
                </p>
              )}
              <p className="text-xs mt-2" style={{ color: "var(--text-muted)" }}>
                Added on {new Date(p.createdAt).toLocaleDateString()}
              </p>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <p className="text-center py-8" style={{ color: "var(--text-secondary)" }}>
          No patients found.
        </p>
      )}
    </motion.div>
  );
}
