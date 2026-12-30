import {
  Facebook,
  Twitter,
  Instagram,
  Mail,
  Phone,
  MapPin,
  Heart,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const shop = [
  "All Categories",
  "Tech & Engineering",
  "Business & Economics",
  "Science & Health",
  "Arts & Humanities",
];
const supports = [
  "Size Guide",
  "Shipping Info",
  "Returns & Exchanges",
  "FAQ",
  "Contact Support",
];
const company = ["About Us", "Our Story", "Careers", "Press", "Blog"];

const Footer = () => {
  const navigate = useNavigate();

  const handleNavClick = (path) => {
    navigate(path);
  };

  return (
    <footer className="relative bg-slate-900 text-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(34,197,94,0.1),_transparent_50%)] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="relative">
        {/* Main footer content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand */}
            <div className="lg:col-span-2 space-y-8">
              <div className="flex items-center gap-3">
                <div className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-500 bg-clip-text text-transparent">
                  CampusTees
                </div>
              </div>
              <p className="font-figtree text-body-md text-slate-400 leading-relaxed max-w-sm">
                Wear Your Identity. Express your department, passion, and
                creativity with custom-designed T-shirts made for university
                students.
              </p>

              {/* Contact info */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-slate-400 hover:text-emerald-400 transition-colors duration-300">
                  <Mail size={18} className="flex-shrink-0" />
                  <span className="font-figtree text-caption">
                    hello@campustees.com
                  </span>
                </div>
                <div className="flex items-center gap-3 text-slate-400 hover:text-emerald-400 transition-colors duration-300">
                  <Phone size={18} className="flex-shrink-0" />
                  <span className="font-figtree text-caption">
                    +233 XX XXX XXXX
                  </span>
                </div>
                <div className="flex items-center gap-3 text-slate-400 hover:text-emerald-400 transition-colors duration-300">
                  <MapPin size={18} className="flex-shrink-0" />
                  <span className="font-figtree text-caption">
                    UCC Campus, Ghana
                  </span>
                </div>
              </div>
            </div>

            {/* Shop */}
            <div className="space-y-6">
              <h3 className="font-poppins font-semibold text-white text-base">
                Shop
              </h3>
              <ul className="space-y-3">
                {shop.map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => handleNavClick("/dashboard")}
                      className="font-figtree text-caption text-slate-400 hover:text-emerald-400 transition duration-300 hover:translate-x-1 inline-flex"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div className="space-y-6">
              <h3 className="font-poppins font-semibold text-white text-base">
                Support
              </h3>
              <ul className="space-y-3">
                {supports.map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => handleNavClick("/dashboard")}
                      className="font-figtree text-caption text-slate-400 hover:text-emerald-400 transition duration-300 hover:translate-x-1 inline-flex"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-6">
              <h3 className="font-poppins font-semibold text-white text-base">
                Company
              </h3>
              <ul className="space-y-3">
                {company.map((item) => (
                  <li key={item}>
                    <button
                      onClick={() =>
                        handleNavClick(
                          item === "About Us" ? "/dashboard/about" : "/",
                        )
                      }
                      className="font-figtree text-caption text-slate-400 hover:text-emerald-400 transition duration-300 hover:translate-x-1 inline-flex"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter section */}
          <div className="mt-16 pt-12 border-t border-slate-800">
            <div className="max-w-md mx-auto lg:mx-0">
              <h4 className="font-poppins font-semibold text-white text-lg mb-3">
                Stay Updated
              </h4>
              <p className="font-figtree text-caption text-slate-400 leading-relaxed mb-6">
                Get the latest designs and campus updates delivered to your
                inbox.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white font-figtree text-caption placeholder-slate-500 focus:outline-none focus:border-emerald-400 focus:bg-slate-800/80 transition duration-300"
                />
                <button className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl font-poppins font-semibold transition duration-300 shadow-lg shadow-emerald-500/25 hover:-translate-y-0.5 active:scale-95">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Social links and bottom bar */}
        <div className="border-t border-slate-800/50 bg-slate-950/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              {/* Social links */}
              <div className="flex items-center gap-6">
                <span className="font-figtree text-caption text-slate-400">
                  Follow us:
                </span>
                <div className="flex gap-4">
                  <a
                    href="https://facebook.com"
                    className="flex items-center justify-center h-10 w-10 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition duration-300"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Facebook"
                  >
                    <Facebook size={20} className="flex-shrink-0" />
                  </a>
                  <a
                    href="https://twitter.com"
                    className="flex items-center justify-center h-10 w-10 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition duration-300"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Twitter"
                  >
                    <Twitter size={20} className="flex-shrink-0" />
                  </a>
                  <a
                    href="https://instagram.com"
                    className="flex items-center justify-center h-10 w-10 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition duration-300"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Instagram"
                  >
                    <Instagram size={20} className="flex-shrink-0" />
                  </a>
                </div>
              </div>

              {/* Copyright */}
              <div className="flex items-center gap-2 font-figtree text-caption text-slate-500">
                <span>
                  &copy; {new Date().getFullYear()} CampusTees. Made with
                </span>
                <Heart
                  size={14}
                  className="text-red-500 fill-current flex-shrink-0"
                />
                <span>for students.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
