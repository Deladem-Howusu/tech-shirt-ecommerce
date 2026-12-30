import { Heart, ShoppingBag, Star, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const shirts = [
  {
    id: 1,
    image: "1st-rule-of-programming-navy-blue-t-shirts.jpg",
    name: "Programming Classic",
    description: "First rule of programming. If it works don't touch it.",
    price: 25.99,
    rating: 4.8,
    isNew: true,
  },
  {
    id: 2,
    image: "There-is-no-place-like-127-0-0-1-Home-t-shirt-black-1.jpg",
    name: "Developer Home",
    description: "There is no place like 127.0.0.1",
    price: 22.99,
    rating: 4.9,
    isPopular: true,
  },
  {
    id: 3,
    image: "React-Js-Javascript-t-shirts-navy-blue.jpg",
    name: "React Developer",
    description: "Built with React, powered by passion.",
    price: 24.99,
    rating: 4.7,
    isNew: true,
  },
  {
    id: 4,
    image: "Android-Developer-pocket-t-shirt-white.jpg",
    name: "Android Dev",
    description: "Android development never looked this good.",
    price: 23.99,
    rating: 4.6,
  },
  {
    id: 5,
    image: "typing-is-not-a-programming-black-t-shirt.jpg",
    name: "Code Master",
    description: "Real programmers don't comment their code.",
    price: 26.99,
    rating: 4.8,
    isPopular: true,
  },
  {
    id: 6,
    image: "Software-Engineer-t-shirt-navy-blue.jpg",
    name: "Software Engineer",
    description: "Engineering excellence in every stitch.",
    price: 27.99,
    rating: 4.9,
  },
  {
    id: 7,
    image: "NodeJS-Javascript-t-shirt-navy-blue.jpg",
    name: "Node.js Ninja",
    description: "Server-side superhero.",
    price: 25.99,
    rating: 4.7,
  },
  {
    id: 8,
    image: "It-Work-On-My-Machine-golden-yellow-t-shirts.jpg",
    name: "Dev Classic",
    description: "It works on my machine!",
    price: 24.99,
    rating: 4.8,
    isPopular: true,
  },
];

function Unisex() {
  const navigate = useNavigate();

  const handleProductClick = (product) => {
    navigate(`/dashboard/product/${product.id}`);
  };

  const handleViewAll = () => {
    navigate("/dashboard");
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(34,197,94,0.08),_transparent_50%)] pointer-events-none" />
      <div className="absolute top-20 left-10 w-24 h-24 bg-pink-500/10 rounded-full blur-2xl animate-float" />
      <div
        className="absolute bottom-20 right-20 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl animate-float"
        style={{ animationDelay: "4s" }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 space-y-4 fade-in-up">
          <h2 className="font-figtree text-display-md text-slate-900">
            Popular Unisex Tees
          </h2>
          <p className="max-w-2xl mx-auto text-body-lg text-slate-600 font-figtree">
            Our best-selling designs that fit everyone. Comfortable, stylish,
            and perfect for campus life.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {shirts.slice(0, 8).map((shirt, index) => (
            <div
              key={shirt.id}
              onClick={() => handleProductClick(shirt)}
              className="group relative bg-white rounded-3xl shadow-lg shadow-slate-200/50 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-300/50 cursor-pointer overflow-hidden fade-in-up"
              style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden rounded-t-3xl">
                <img
                  src={shirt.image}
                  alt={shirt.name}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                  {shirt.isNew && (
                    <span className="bg-emerald-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                      New
                    </span>
                  )}
                  {shirt.isPopular && (
                    <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                      Popular
                    </span>
                  )}
                </div>

                {/* Wishlist */}
                <button className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg transition hover:bg-white hover:scale-110">
                  <Heart
                    size={16}
                    className="text-slate-600 group-hover:text-red-500 transition-colors"
                  />
                </button>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                      <ShoppingBag size={20} className="text-slate-700" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={
                          i < Math.floor(shirt.rating)
                            ? "text-yellow-400 fill-current"
                            : "text-slate-300"
                        }
                      />
                    ))}
                  </div>
                  <span className="text-caption text-slate-500 font-figtree">
                    {shirt.rating}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-poppins font-semibold text-slate-900 text-base group-hover:text-emerald-600 transition-colors duration-300">
                  {shirt.name}
                </h3>

                {/* Description */}
                <p className="font-figtree text-caption text-slate-600 line-clamp-2">
                  {shirt.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-2">
                  <span className="font-poppins text-xl font-bold text-slate-900">
                    GH₵{shirt.price}
                  </span>
                  <div className="flex items-center text-caption font-semibold text-emerald-600 group-hover:text-emerald-500 transition-colors duration-300">
                    <span>Shop</span>
                    <ArrowRight
                      size={14}
                      className="ml-1 transition group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div
          className="text-center fade-in-up"
          style={{ animationDelay: "0.8s", opacity: 0 }}
        >
          <button
            onClick={handleViewAll}
            className="group inline-flex items-center justify-center gap-3 rounded-3xl bg-slate-900 px-8 py-4 font-semibold text-white shadow-lg shadow-slate-900/25 transition duration-300 hover:bg-slate-800 hover:shadow-xl hover:shadow-slate-900/30 hover:-translate-y-1 active:scale-95"
          >
            <span>View All Products</span>
            <ArrowRight
              size={18}
              className="flex-shrink-0 transition group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Unisex;
