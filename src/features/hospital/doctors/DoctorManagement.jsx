import useFetch from '../../../hooks/useFetch.js'
import { ENDPOINTS } from '../../../lib/api/endpoints.js'
import http from '../../../lib/api/http.js'

const DoctorManagement = () => {
  const { data, loading, error, refetch } = useFetch(ENDPOINTS.DOCTORS.LIST)

  const verifyDoctor = async (id) => {
    try {
      await http.post(ENDPOINTS.DOCTORS.VERIFY(id))
      await refetch()
    } catch (e) {
      // noop minimal error UI
    }
  }

  return (
    <section className="bg-white border rounded p-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold">Doctor Management</h2>
        <button onClick={() => refetch()} className="text-sm px-2 py-1 border rounded">Refresh</button>
      </div>
      {loading && <p className="text-sm text-gray-600">Loading...</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
      {data && Array.isArray(data) && (
        <ul className="text-sm divide-y">
          {data.map((doc) => (
            <li key={doc._id} className="py-2 flex items-center justify-between">
              <div>
                <div className="font-medium">{doc.name}</div>
                <div className="text-gray-600">{doc.specialization || doc.credentials?.specialization || '—'}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-1 rounded ${doc.credentials?.verified || doc.verified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                  {doc.credentials?.verified || doc.verified ? 'Verified' : 'Pending'}
                </span>
                {!doc.credentials?.verified && !doc.verified && (
                  <button onClick={() => verifyDoctor(doc._id)} className="text-xs px-2 py-1 border rounded">Verify</button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default DoctorManagement


