import { Heart, Menu, Package, Search, ShoppingBag, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import TopSidebar from "./Sidebar";
import { useState } from "react";

const navButtons = [
  { name: "Orders", icon: Package, href: "dashboard/orders" },
  { name: "Favorite", icon: Heart, href: "dashboard/favorites" },
  { name: "Cart", icon: ShoppingBag, href: "dashboard/cart" },
];

const navList = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/dashboard" },
  { name: "Design Your Shirt", href: "/dashboard/design" },
  { name: "About", href: "/dashboard/about" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <nav className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-xl border-b border-white/10 px-4 py-4 shadow-sm">
        <div className="container mx-auto flex items-center justify-between gap-4">
          {/* Left: Logo */}
          <div className="flex items-center gap-3">
            <h1
              onClick={() => navigate("/")}
              className="cursor-pointer font-poppins text-lg font-bold sm:text-xl bg-gradient-to-r from-emerald-400 to-emerald-500 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300"
            >
              CampusTees
            </h1>
          </div>

          {/* Center: Nav links (desktop only) */}
          <ul className="hidden lg:flex items-center gap-8" role="navigation">
            {navList.map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => navigate(item.href)}
                  className="font-figtree text-body-md text-slate-200 transition duration-300 hover:text-emerald-400 hover:translate-x-0.5 active:text-emerald-500"
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>

          {/* Right: Actions */}
          <div className="flex items-center gap-1">
            {navButtons.map(({ name, icon, href }) => {
              const Icon = icon;
              return (
                <button
                  onClick={() => navigate(href)}
                  key={name}
                  title={name}
                  className="flex items-center gap-2 rounded-xl px-2 py-2 text-slate-300 hover:text-emerald-400 hover:bg-emerald-500/10 transition duration-300"
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  <span className="hidden md:inline font-figtree text-caption font-medium">
                    {name}
                  </span>
                </button>
              );
            })}

            {/* Avatar */}
            <button
              className="ml-2 h-10 w-10 overflow-hidden rounded-full cursor-pointer border border-emerald-400/30 hover:border-emerald-400 transition duration-300 hover:shadow-lg hover:shadow-emerald-500/20 flex-shrink-0"
              title="User Profile"
            >
              <img
                src="https://i.pravatar.cc/400"
                alt="User Avatar"
                className="h-full w-full object-cover"
              />
            </button>

            {/* Mobile menu icon */}
            <button
              onClick={() => setOpen(true)}
              className="ml-1 rounded-lg p-2 text-slate-300 hover:text-emerald-400 hover:bg-emerald-500/10 lg:hidden transition duration-300"
              title="Menu"
            >
              <Menu size={20} className="flex-shrink-0" />
            </button>
          </div>
        </div>
      </nav>
      <TopSidebar isOpen={open} onClose={() => setOpen(false)} nav={navList} />
    </>
  );
}

export default Navbar;
