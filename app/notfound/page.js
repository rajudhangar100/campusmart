"use client";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center px-6">
      <div className="bg-white shadow-xl rounded-lg p-8 max-w-md">
        {/* Warning Icon */}
        <AlertTriangle size={50} className="text-red-500 mb-4 animate-bounce" />
        
        {/* Error Message */}
        <h1 className="text-2xl font-bold text-gray-800">
          Sorry, your required product was not found!
        </h1>
        <p className="text-gray-600 mt-2">
          The product you're looking for might have been removed or doesn't exist.
        </p>

        {/* Go Back Button */}
        <Link href="/">
          <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
            Back to Home
          </button>
        </Link>
      </div>
    </div>
  );
}
