const LoadingSpinner = () => {
  return (
    <div className="text-center py-4">
      <span className="animate-spin inline-block w-6 h-6 border-4 border-palette-2 border-t-transparent rounded-full" />
      <p className="mt-2 text-gray-500">Loading...</p>
    </div>
  );
};

export default LoadingSpinner;
