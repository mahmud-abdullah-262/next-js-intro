'use client';

import Link from 'next/link';
import React from 'react';


const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white px-6">
      <div className="text-center max-w-xl">
        <h1 className="text-8xl font-extrabold tracking-tight mb-4">404</h1>
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Oops! Page not found
        </h2>
        <p className="text-gray-400 mb-8">
          The page you are looking for doesn’t exist or has been moved.
        </p>

        <div className="flex items-center justify-center gap-4">
          <Link
            href="/"
            className="px-6 py-3 rounded-2xl bg-white text-gray-900 font-medium hover:bg-gray-200 transition"
          >
            Go Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="px-6 py-3 rounded-2xl border border-gray-600 hover:bg-gray-800 transition"
          >
            Go Back
          </button>
        </div>

        <div className="mt-12 opacity-60 text-sm">
          <p>Error code: 404_NOT_FOUND</p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;