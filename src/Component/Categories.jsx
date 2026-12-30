const categories = [
  {
    id: 1,
    name: "Tech and Engineering",
    image: "tech.jpg",
    description:
      "Built for innovators, problem-solvers, and engineers shaping the future.",
  },
  {
    id: 2,
    name: "Arts and Humanities",
    image: "art.jpg",
    description:
      "Created for creatives, thinkers, and professionals in arts, law, and humanities.",
  },
  {
    id: 3,
    name: "Science and Health",
    image: "health.jpg",
    description:
      "Designed for scientists, health workers, and minds driven by discovery.",
  },
  {
    id: 4,
    name: "Business and Economics",
    image: "business.jpg",
    description:
      "Made for strategists, entrepreneurs, and leaders who move the economy.",
  },
];

function Categories() {
  return (
    <div className="category overflow-x-hidden bg-white pb-20 pt-10 px-10 relative">
      {/* Floating background elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-20 right-20 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative">
        <h1 className="text-center text-3xl text-gray-800 font-medium fade-in-up">
          CATEGORIES
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mt-10 gap-4">
        {/* Category Cards */}
        {categories.map((category, index) => (
          <div
            key={category.id}
            className="bg-white rounded-2xl relative flex flex-col items-center py-5 px-5 shadow-md hover:translate-y-4 hover:shadow-xl transition-all duration-500 group animate-fade-in-up"
            style={{ animationDelay: `${index * 0.15}s` }}
          >
            {/* Hover overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5 rounded-2xl transition-all duration-500" />

            <div className="w-25 h-25 my-5 relative">
              <img
                className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105 group-hover:rotate-1"
                src={category.image}
                alt={category.name}
              />
              {/* Image overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-xl transition-all duration-500" />
            </div>

            <div className="pb-10 relative z-10">
              <h2 className="text-center text-xsm text-gray-600 font-semibold my-2 transition-colors duration-300 group-hover:text-blue-600">
                {category.name}
              </h2>
              <p className="text-center text-gray-600 my-2 text-sm transition-all duration-300 group-hover:text-gray-700">
                {category.description}
              </p>
            </div>

            <div className="absolute cursor-pointer bottom-5 text-sm text-white bg-blue-600 px-5 font-medium mt-5 py-1 rounded-2xl text-center transition-all duration-300 hover:bg-blue-700 hover:scale-105 hover:shadow-lg group-hover:shadow-blue-500/25">
              View collection
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;
