import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import axios from "../../../lib/axios.js";

export default function CreatePrescription() {
  const navigate = useNavigate();
  const { patientId } = useParams();

  const [patientName, setPatientName] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [notes, setNotes] = useState("");
  const [medicines, setMedicines] = useState([{ name: "", dosage: "", frequency: "" }]);
  const [isSaving, setIsSaving] = useState(false);

  const handleMedicineChange = (index, field, value) => {
    const newMeds = [...medicines];
    newMeds[index][field] = value;
    setMedicines(newMeds);
  };

  const addMedicine = () => {
    setMedicines([...medicines, { name: "", dosage: "", frequency: "" }]);
  };

  const removeMedicine = (index) => {
    const newMeds = medicines.filter((_, i) => i !== index);
    setMedicines(newMeds);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const payload = {
        patientId,
        patientName,
        diagnosis,
        notes,
        medicines,
      };

      await axios.post("/doctor/prescriptions", payload);
      navigate("/doctor/prescriptions");
    } catch (err) {
      console.error("Error saving prescription:", err);
      alert("Failed to save prescription. Check console for details.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <motion.div
      className="p-8 space-y-8"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">💊 Create Prescription</h2>
          <p className="text-gray-400 mt-1">Add new prescription details below.</p>
        </div>
        <button
          onClick={() => navigate("/doctor/prescriptions")}
          className="px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-cyan-400 to-teal-500 text-black hover:scale-105 transition-all"
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="glass-card rounded-2xl p-8 border border-cyan-500/20 space-y-6"
      >
        {/* Patient Info */}
        <div>
          <label className="block text-gray-300 mb-2 text-sm font-medium">Patient Name</label>
          <input
            type="text"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="Enter patient name"
            className="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-cyan-500/20 focus:outline-none focus:border-cyan-400 text-white placeholder-gray-500"
            required
          />
        </div>

        <div>
          <label className="block text-gray-300 mb-2 text-sm font-medium">Diagnosis</label>
          <input
            type="text"
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
            placeholder="e.g. Viral Fever, Migraine"
            className="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-cyan-500/20 focus:outline-none focus:border-cyan-400 text-white placeholder-gray-500"
            required
          />
        </div>

        {/* Notes */}
        <div>
          <label className="block text-gray-300 mb-2 text-sm font-medium">Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add special instructions or remarks..."
            rows="3"
            className="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-cyan-500/20 focus:outline-none focus:border-cyan-400 text-white placeholder-gray-500"
          />
        </div>

        {/* Medicine Section */}
        <div>
          <h3 className="text-xl font-semibold text-cyan-300 mb-4">🧾 Medicines</h3>

          {medicines.map((med, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex flex-wrap gap-4 items-center bg-gray-900/40 p-4 rounded-xl border border-cyan-500/10 mb-3"
            >
              <input
                type="text"
                placeholder="Medicine name"
                value={med.name}
                onChange={(e) => handleMedicineChange(index, "name", e.target.value)}
                className="flex-1 min-w-[180px] px-3 py-2 rounded-lg bg-gray-800/60 border border-cyan-500/20 focus:outline-none focus:border-cyan-400 text-white placeholder-gray-500"
                required
              />
              <input
                type="text"
                placeholder="Dosage (e.g. 500mg)"
                value={med.dosage}
                onChange={(e) => handleMedicineChange(index, "dosage", e.target.value)}
                className="w-40 px-3 py-2 rounded-lg bg-gray-800/60 border border-cyan-500/20 focus:outline-none focus:border-cyan-400 text-white placeholder-gray-500"
                required
              />
              <input
                type="text"
                placeholder="Frequency (e.g. 2x/day)"
                value={med.frequency}
                onChange={(e) => handleMedicineChange(index, "frequency", e.target.value)}
                className="w-40 px-3 py-2 rounded-lg bg-gray-800/60 border border-cyan-500/20 focus:outline-none focus:border-cyan-400 text-white placeholder-gray-500"
                required
              />
              {medicines.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeMedicine(index)}
                  className="text-red-400 hover:text-red-300 transition"
                >
                  ✕
                </button>
              )}
            </motion.div>
          ))}

          <button
            type="button"
            onClick={addMedicine}
            className="mt-3 px-5 py-2 rounded-lg text-cyan-400 border border-cyan-400/40 hover:bg-cyan-400/10 transition-all"
          >
            + Add Medicine
          </button>
        </div>

        {/* Submit */}
        <motion.button
          type="submit"
          disabled={isSaving}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-500 text-black font-semibold text-lg hover:scale-105 transition-all"
        >
          {isSaving ? "Saving..." : "Save Prescription"}
        </motion.button>
      </form>
    </motion.div>
  );
}
