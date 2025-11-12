import { useState } from 'react'
import http from '../../../lib/api/http.js'
import { ENDPOINTS } from '../../../lib/api/endpoints.js'

const SystemAdministration = () => {
  const [departments, setDepartments] = useState('')
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  const saveDepartments = async () => {
    setSaved(false)
    setError('')
    try {
      const payload = departments
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
      await http.post(ENDPOINTS.USERS.HOSPITAL_DEPARTMENTS, { departments: payload })
      setSaved(true)
    } catch (e) {
      setError(e?.response?.data?.error || e.message || 'Failed to save')
    }
  }

  return (
    <section className="bg-white border rounded p-4">
      <h2 className="text-lg font-semibold mb-2">System Administration</h2>
      <p className="text-sm text-gray-600 mb-3">Configure departments, permissions, and hospital settings.</p>
      <div className="flex items-center gap-2">
        <input value={departments} onChange={(e) => setDepartments(e.target.value)} placeholder="Departments (comma-separated)" className="border p-2 rounded w-full" />
        <button onClick={saveDepartments} className="px-3 py-2 border rounded">Save</button>
      </div>
      {saved && <p className="text-sm text-green-700 mt-2">Saved</p>}
      {error && <p className="text-sm text-red-700 mt-2">{error}</p>}
    </section>
  )
}

export default SystemAdministration


