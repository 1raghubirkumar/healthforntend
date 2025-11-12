import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center px-6">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white shadow-md mb-6">
          <span className="text-3xl font-bold text-indigo-600">404</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-600">
          Page not found
        </h1>
        <p className="text-gray-600 max-w-md mx-auto mb-8">
          The page you're looking for doesn't exist, was moved, or is temporarily unavailable.
        </p>
        <Link
          to="/"
          className="btn btn--primary btn-lg"
        >
          Go back home
        </Link>
      </div>
    </div>
  )
}

export default NotFound