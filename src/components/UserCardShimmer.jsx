const UserCardShimmer = () => {
  return (
    <div className="card bg-gray-800 w-100 shadow-xl overflow-hidden animate-pulse">
      <div className="h-100 bg-gray-700"></div>

      <div className="card-body p-6">
        <div className="h-7 bg-gray-700 rounded w-2/3 mb-3"></div>

        <div className="h-4 bg-gray-700 rounded w-1/3 mb-5"></div>

        <div className="h-4 bg-gray-700 rounded w-20 mb-2"></div>

        <div className="h-4 bg-gray-700 rounded w-full mb-2"></div>
        <div className="h-4 bg-gray-700 rounded w-4/5"></div>

        <div className="flex justify-center gap-10 mt-6">
          <div className="w-16 h-16 rounded-full bg-gray-700"></div>
          <div className="w-16 h-16 rounded-full bg-gray-700"></div>
        </div>
      </div>
    </div>
  );
};

export default UserCardShimmer;
