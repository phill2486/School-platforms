import Link from "next/link";

/**
 * Custom 404 Page for Invalid School Routes
 * 
 * Displayed when:
 * - School ID doesn't exist in the database
 * - User navigates to non-existent school URL
 */
export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-black text-gray-200 mb-4">404</h1>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            School Not Found
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            The school you're looking for doesn't exist or may have been moved.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            What you can do:
          </h3>
          <ul className="text-left space-y-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-2xl mr-3">🏠</span>
              <span>Return to the homepage to browse all schools</span>
            </li>
            <li className="flex items-start">
              <span className="text-2xl mr-3">🔍</span>
              <span>Check the URL for typos in the school ID</span>
            </li>
            <li className="flex items-start">
              <span className="text-2xl mr-3">📧</span>
              <span>Contact support if you believe this is an error</span>
            </li>
          </ul>
        </div>

        <Link 
          href="/"
          className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
        >
          ← Back to Homepage
        </Link>
      </div>
    </div>
  );
}
