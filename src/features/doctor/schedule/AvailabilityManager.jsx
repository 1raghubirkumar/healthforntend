import { useEffect, useState } from "react";
import { getAvailability, addAvailability, deleteAvailability } from "./api";

export default function AvailabilityManager() {
  const [slots, setSlots] = useState([]);
  const [form, setForm] = useState({ date: "", from: "", to: "" });
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const data = await getAvailability();
      setSlots(data.items || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    if (!form.date || !form.from || !form.to) return alert("Fill all fields");
    await addAvailability(form);
    setForm({ date: "", from: "", to: "" });
    load();
  }

  async function handleDelete(id) {
    await deleteAvailability(id);
    load();
  }
  // Removed stray handleLogin function unrelated to availability management

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1
        className="text-4xl font-bold mb-2"
        style={{ color: "var(--primary-cyan)" }}
      >
        Availability Manager
      </h1>
      <p
        className="text-lg mb-8"
        style={{ color: "var(--text-secondary)" }}
      >
        Add or remove your available time slots.
      </p>

      {/* INPUT CARD */}
      <div className="bg-[rgba(0,0,0,0.35)] border border-cyan-700/40 rounded-xl p-6 mb-10 backdrop-blur-xl">
        <form onSubmit={handleAdd} className="grid grid-cols-4 gap-4 items-center">
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="bg-slate-900/50 border border-slate-700 rounded px-3 py-3 text-white"
          />
          <input
            type="time"
            value={form.from}
            onChange={(e) => setForm({ ...form, from: e.target.value })}
            className="bg-slate-900/50 border border-slate-700 rounded px-3 py-3 text-white"
          />
          <input
            type="time"
            value={form.to}
            onChange={(e) => setForm({ ...form, to: e.target.value })}
            className="bg-slate-900/50 border border-slate-700 rounded px-3 py-3 text-white"
          />
          <button
            type="submit"
            className="py-3 rounded-lg bg-gradient-to-r from-cyan-600 to-teal-500 hover:opacity-85 transition font-semibold"
          >
            + Add Slot
          </button>
        </form>
      </div>

      {/* LIST CARD */}
      <div className="space-y-4">
        {loading ? (
          <p style={{ color: "var(--text-secondary)" }}>Loading...</p>
        ) : slots.length === 0 ? (
          <p style={{ color: "var(--text-secondary)" }}>No availability yet.</p>
        ) : (
          slots.map((s) => (
            <div
              key={s._id}
              className="bg-[rgba(0,0,0,0.3)] border border-slate-700 p-4 rounded-xl flex justify-between items-center backdrop-blur"
            >
              <div>
                <div className="text-white font-semibold">
                  {new Date(s.start).toLocaleDateString()} •{" "}
                  {new Date(s.start).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} →{" "}
                  {new Date(s.end).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </div>
              </div>

              <button
                onClick={() => handleDelete(s._id)}
                className="px-4 py-2 bg-red-600/70 hover:bg-red-600 text-white rounded-lg transition"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
