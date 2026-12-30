function NotFound({ color = "[#455a64ad]" }) {
  return (
    <div
      className={`not-found w-full h-screen flex flex-col items-center justify-center bg-${color} text-gray-400`}
    >
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-white text-xl">404 Not Found</h1>
        <p className="text-sm">
          Sorry. We are currently working on this feature
        </p>
      </div>
      <div className="w-60 lg:w-84 text-white text-center py-2 rounded mt-6">
        <img
          src="/404.png"
          alt="404 Not Found"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="inline">
        <button className=" mt-4 px-5 py-2 bg-[#3b5460] font-semibold text-white rounded-lg hover:bg-violet-600 transition">
          Go to Shop
        </button>
      </div>
    </div>
  );
}

export default NotFound;
