"use client";

import { useEffect } from "react";
import Link from "next/link";

/**
 * Error Boundary for School Routes
 * 
 * Catches errors during:
 * - Theme component loading
 * - Dynamic imports
 * - Runtime errors in components
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to console for debugging
    console.error("School route error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        <div className="mb-8">
          <div className="text-6xl mb-4">⚠️</div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Something Went Wrong
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            We encountered an error while loading this school's page.
          </p>
          {error.message && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-red-800 font-mono">
                {error.message}
              </p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Try these options:
          </h3>
          <ul className="text-left space-y-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-2xl mr-3">🔄</span>
              <span>Reload the page to try again</span>
            </li>
            <li className="flex items-start">
              <span className="text-2xl mr-3">🏠</span>
              <span>Return to the homepage</span>
            </li>
            <li className="flex items-start">
              <span className="text-2xl mr-3">🛠️</span>
              <span>Contact support if the problem persists</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            Try Again
          </button>
          <Link 
            href="/"
            className="inline-block px-8 py-4 bg-white text-gray-900 border-2 border-gray-300 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
