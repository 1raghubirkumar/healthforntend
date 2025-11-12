// StepSpecialization.jsx
export default function StepSpecialization({ next }) {
  const specializations = [
    "General Physician",
    "Cardiology",
    "Neurology",
    "Orthopedics",
    "Dermatology",
    "Pediatrics",
    "Psychiatry",
    "ENT"
  ]

  return (
    <div className="glass-panel p-8">
      <h2 className="text-2xl font-semibold mb-6 text-center">Select Specialization</h2>

      <div className="grid grid-cols-2 gap-4">
        {specializations.map((item) => (
          <button
            key={item}
            className="glass-btn w-full py-3 text-sm"
            onClick={() => next({ specialization: item })}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  )
}
