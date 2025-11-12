import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import axios from "../../../lib/axios.js";

export default function Messages() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const chatEndRef = useRef(null);

  // Fetch patients (or mock data if backend not connected)
  useEffect(() => {
    async function fetchPatients() {
      try {
        const res = await axios.get("/doctor/patients").catch(() => ({
          data: [
            { id: "1", name: "Ravi Sharma", lastActive: "2 min ago" },
            { id: "2", name: "Priya Verma", lastActive: "5 min ago" },
            { id: "3", name: "Aman Yadav", lastActive: "10 min ago" },
          ],
        }));
        setPatients(res.data);
      } catch (err) {
        console.error("Failed to load patients", err);
      }
    }

    fetchPatients();
  }, []);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Mock message fetch
  const handleSelectPatient = async (patient) => {
    setSelectedPatient(patient);
    const res = await axios.get(`/doctor/messages/${patient.id}`).catch(() => ({
      data: [
        { from: "patient", text: "Good morning, doctor!", time: "09:30 AM" },
        { from: "doctor", text: "Good morning! How are you feeling today?", time: "09:31 AM" },
        { from: "patient", text: "Feeling better, thank you.", time: "09:33 AM" },
      ],
    }));
    setMessages(res.data);
  };

  // Handle new message
  const handleSend = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msg = {
      from: "doctor",
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, msg]);
    setNewMessage("");

    // Mock send
    await axios.post(`/doctor/messages/${selectedPatient.id}`, msg).catch(() => {});
  };

  return (
    <motion.div
      className="flex h-[85vh] p-6 gap-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Sidebar – Patient List */}
      <div className="w-1/4 bg-gray-900/40 rounded-2xl border border-cyan-500/20 p-4 overflow-y-auto">
        <h2 className="text-xl font-semibold text-cyan-300 mb-4">Patients</h2>

        {patients.map((p) => (
          <motion.div
            key={p.id}
            whileHover={{ scale: 1.02 }}
            onClick={() => handleSelectPatient(p)}
            className={`cursor-pointer p-3 rounded-xl mb-2 ${
              selectedPatient?.id === p.id
                ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/20 border border-cyan-400/30"
                : "bg-gray-800/40 hover:bg-gray-700/30"
            }`}
          >
            <div className="flex items-center justify-between">
              <h4 className="text-white font-medium">{p.name}</h4>
              <span className="text-xs text-gray-400">{p.lastActive}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Chat Window */}
      <div className="flex-1 flex flex-col glass-card rounded-2xl border border-cyan-500/20">
        {!selectedPatient ? (
          <div className="flex items-center justify-center flex-1 text-gray-400">
            Select a patient to start chatting 💬
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="p-4 border-b border-cyan-500/10 flex justify-between items-center bg-gradient-to-r from-cyan-900/30 to-blue-900/30 rounded-t-2xl">
              <div>
                <h3 className="text-white text-lg font-semibold">{selectedPatient.name}</h3>
                <p className="text-sm text-gray-400">Active {selectedPatient.lastActive}</p>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`flex ${
                    msg.from === "doctor" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[70%] p-3 rounded-2xl text-sm ${
                      msg.from === "doctor"
                        ? "bg-gradient-to-r from-cyan-500/30 to-teal-500/20 text-cyan-100"
                        : "bg-gray-800/60 text-gray-200"
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span className="block text-xs mt-1 text-gray-400 text-right">
                      {msg.time}
                    </span>
                  </div>
                </motion.div>
              ))}
              <div ref={chatEndRef}></div>
            </div>

            {/* Input Area */}
            <form
              onSubmit={handleSend}
              className="p-4 border-t border-cyan-500/10 flex gap-3 bg-gray-900/40 rounded-b-2xl"
            >
              <input
                type="text"
                placeholder="Type your message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl bg-gray-800/60 border border-cyan-500/20 focus:outline-none focus:border-cyan-400 text-white placeholder-gray-500"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-500 text-black font-semibold hover:scale-105 transition-all"
              >
                Send
              </button>
            </form>
          </>
        )}
      </div>
    </motion.div>
  );
}
