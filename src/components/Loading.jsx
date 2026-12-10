
const Loading = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white">
      {/* Spinner */}
      <div className="relative h-16 w-16">
        <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      </div>

      {/* Loading Text */}
      <h2 className="mt-5 text-lg font-semibold text-gray-800">
        Loading...
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Please wait while we load your content.
      </p>
    </div>
  );
};

export default Loading;
