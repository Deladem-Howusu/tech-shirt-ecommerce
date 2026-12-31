import { Heart, Menu, Package, Search, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import TopSidebar from "./Sidebar";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../hooks/useFavorites";

const navButtons = [
  { name: "Orders", icon: Package, href: "orders" },
  { name: "Favorite", icon: Heart, href: "favorites" },
  { name: "Cart", icon: ShoppingBag, href: "cart" },
];

const navList = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "" },
  { name: "Design Your Shirt", href: "design" },
  { name: "About", href: "about" },
];

function ShopNavbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { itemCount } = useCart();
  const { favorites } = useFavorites();
  const counts = { Cart: itemCount, Favorite: favorites.length };

  return (
    <>
      <nav className="sticky shop top-0 z-50 bg-[#14201a] px-4 py-3 shadow-sm">
        <div className="flex  gap-4 items-center justify-between">
          <div className="">
            <h1
              onClick={() => navigate("/")}
              className="cursor-pointer text-lg font-bold text-emerald-400 sm:text-xl"
            >
              CampusTees
            </h1>

            {/* <div className="hidden sm:flex w-full max-w-[26rem] items-center rounded-2xl bg-gray-500/10 px-3 py-2 transition hover:bg-gray-500/20">
              <Search size={16} className="text-gray-300" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search products..."
                className="ml-3 w-full bg-transparent text-sm text-gray-200 placeholder:text-gray-400 focus:outline-none"
              />
            </div> */}
          </div>

          <ul className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-100">
            {navList.map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => navigate(item.href)}
                  className="transition hover:text-emerald-400"
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            {navButtons.map(({ name, icon, href }) => {
              const Icon = icon;
              return (
                <div key={name} className="relative">
                  <button
                    onClick={() => navigate(href)}
                    aria-label={name}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 transition hover:bg-gray-400/20"
                  >
                    <Icon className="h-5 w-5 text-gray-100" />
                    <span className="hidden md:inline text-sm text-gray-100">
                      {name}
                    </span>
                  </button>
                  {counts[name] > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white">
                      {counts[name]}
                    </span>
                  )}
                </div>
              );
            })}

            <figure className="ml-2 h-8 w-8 overflow-hidden rounded-full cursor-pointer border border-white/10">
              <img
                src="https://i.pravatar.cc/400"
                alt="User Avatar"
                className="h-full w-full object-cover"
              />
            </figure>

            <button
              onClick={() => setOpen(true)}
              className="ml-2 rounded-lg p-2 text-gray-100 hover:bg-gray-400/20 lg:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* <div className="mt-3 block lg:hidden">
          <div className="flex w-full items-center rounded-2xl bg-gray-500/10 px-3 py-2">
            <Search size={16} className="text-gray-300" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search products..."
              className="ml-3 w-full bg-transparent text-sm text-gray-200 placeholder:text-gray-400 focus:outline-none"
            />
          </div>
        </div> */}
      </nav>
      <TopSidebar isOpen={open} onClose={() => setOpen(false)} nav={navList} />
    </>
  );
}

export default ShopNavbar;
