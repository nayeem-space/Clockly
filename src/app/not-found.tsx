import Link from "next/link";
import React from "react";

const NotFound: React.FC = () => {
  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center text-center bg-gray-50">
      <h1 className="text-6xl font-extrabold text-gray-800 mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-6">
        Sorry, the page you are looking for does not exist
      </p>
      <Link
        href="/dashboard"
        className="px-6 py-3 bg-blue-500 text-white rounded-2xl font-medium shadow-md hover:bg-blue-700 transition"
      >
        Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;
