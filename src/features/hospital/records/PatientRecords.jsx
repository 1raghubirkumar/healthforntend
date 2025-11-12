import useFetch from '../../../hooks/useFetch.js'
import { ENDPOINTS } from '../../../lib/api/endpoints.js'

const PatientRecords = () => {
  const { data, loading, error, refetch } = useFetch(ENDPOINTS.RECORDS.LIST)

  return (
    <section className="bg-white border rounded p-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold">Patient Records</h2>
        <button onClick={() => refetch()} className="text-sm px-2 py-1 border rounded">Refresh</button>
      </div>
      {loading && <p className="text-sm text-gray-600">Loading...</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
      {data && Array.isArray(data) && (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="py-2 pr-4">Patient</th>
                <th className="py-2 pr-4">Type</th>
                <th className="py-2 pr-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {data.slice(0, 10).map((rec) => (
                <tr key={rec._id} className="border-b last:border-0">
                  <td className="py-2 pr-4">{rec.patientName || rec.patient?.name || '—'}</td>
                  <td className="py-2 pr-4">{rec.type || rec.category || 'Record'}</td>
                  <td className="py-2 pr-4">{new Date(rec.createdAt || rec.date).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default PatientRecords


