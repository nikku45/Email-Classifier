export default function LoadingSpinner({ message = "Processing..." }) {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200 mb-6">
      <div className="flex flex-col items-center justify-center">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        </div>
        <p className="mt-4 text-gray-600 font-medium">{message}</p>
        <p className="text-sm text-gray-400 mt-1">This may take a few moments...</p>
      </div>
    </div>
  );
}