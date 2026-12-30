import {
  ShoppingBag,
  Sparkles,
  ArrowRight,
  Users,
  Shirt,
  Star,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  const handleShopClick = () => navigate("/dashboard");
  const handleDesignClick = () => navigate("/dashboard/design");

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-950 text-white py-10">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-[url('bg.png')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-emerald-900/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,197,94,0.15),_transparent_40%),radial-gradient(circle_at_bottom_left,_rgba(236,72,153,0.1),_transparent_50%)] pointer-events-none" />

      {/* Floating elements for visual interest */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-20 right-10 w-40 h-40 bg-pink-500/10 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative z-10 flex min-h-screen items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* Left content */}
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300 shadow-lg shadow-emerald-500/10 fade-in-up">
                <Sparkles size={18} className="animate-pulse-slow" />
                <span>For Every Student, Every Department</span>
              </div>

              {/* Main heading */}
              <h1
                className="head text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl fade-in-up"
                style={{ animationDelay: "0.15s" }}
              >
                Wear Your
                <span className="block text-emerald-400">Identity</span>
              </h1>

              {/* Description */}
              <p
                className="max-w-xl text-lg leading-8 text-slate-300 fade-in-up"
                style={{ animationDelay: "0.3s" }}
              >
                Express your department, passion, and creativity with
                custom-designed T-shirts made for university students. From club
                merch to personal statements.
              </p>

              {/* CTA Buttons */}
              <div
                className="flex flex-col gap-4 sm:flex-row fade-in-up"
                style={{ animationDelay: "0.45s" }}
              >
                <button
                  onClick={handleShopClick}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-4 py-1 text-sm font-medium text-white shadow-2xl shadow-emerald-500/25 transition duration-300 hover:bg-emerald-400 hover:shadow-emerald-400/30 hover:-translate-y-1"
                >
                  <ShoppingBag size={18} />
                  Shop Collection
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </button>
                <button
                  onClick={handleDesignClick}
                  className="inline-flex items-center justify-center gap-2 rounded-3xl border border-white/20 bg-white/5 px-8 py-4 text-lg font-medium text-white backdrop-blur-xl transition duration-300 hover:bg-white/10 hover:border-white/30 hover:-translate-y-1"
                >
                  <Shirt size={20} />
                  Design Your Own
                </button>
              </div>

              {/* Stats */}
              <div
                className="grid grid-cols-3 gap-6 pt-8 fade-in-up"
                style={{ animationDelay: "0.6s" }}
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-400">
                    500+
                  </div>
                  <div className="text-sm text-slate-400">Happy Students</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-400">50+</div>
                  <div className="text-sm text-slate-400">Club Designs</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-400">
                    4.9★
                  </div>
                  <div className="text-sm text-slate-400">Student Rating</div>
                </div>
              </div>
            </div>

            {/* Right content - Visual placeholder */}
            <div
              className="relative fade-in-up"
              style={{ animationDelay: "0.75s" }}
            >
              <div className="relative mx-auto max-w-md">
                {/* Mock product showcase */}
                <div className="relative rounded-[3rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-black/30 backdrop-blur-xl">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                        <Users size={20} className="text-emerald-400" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">
                          CampusTees
                        </div>
                        <div className="text-xs text-slate-400">
                          Custom apparel for students
                        </div>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-slate-800 p-4">
                      <div className="flex items-center gap-2 text-sm text-slate-300">
                        <Star size={16} className="text-yellow-400" />
                        <span>Design your perfect tee in minutes</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating badges */}
                <div className="absolute -top-4 -right-4 rounded-2xl bg-emerald-500 px-3 py-2 text-sm font-semibold text-white shadow-lg">
                  New Designs
                </div>
                <div className="absolute -bottom-4 -left-4 rounded-2xl bg-pink-500 px-3 py-2 text-sm font-semibold text-white shadow-lg">
                  Fast Delivery
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
