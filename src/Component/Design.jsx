import { Palette, Sparkles, ArrowRight, Upload, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

function DesignYourOwn() {
  const navigate = useNavigate();

  const handleDesignClick = () => {
    navigate("/dashboard/design");
  };

  const features = [
    {
      icon: Upload,
      title: "Upload Your Design",
      description: "Bring your vision to life with our easy upload tools",
    },
    {
      icon: Palette,
      title: "Customize Colors",
      description: "Choose from unlimited color combinations",
    },
    {
      icon: Zap,
      title: "Instant Preview",
      description: "See your design on the shirt before ordering",
    },
  ];

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-slate-900 text-white py-10">
      {/* Background */}
      <div className="absolute inset-0 bg-[url('Design.png')] bg-cover bg-center opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-emerald-900/30" />

      {/* Floating elements */}
      <div className="absolute top-20 left-20 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-20 right-20 w-32 h-32 bg-pink-500/10 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "4s" }}
      />

      <div className="relative z-10 flex min-h-screen items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            {/* Left content */}
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-300 shadow-lg shadow-emerald-500/10 fade-in-up font-gotesk">
                <Sparkles
                  size={16}
                  className="animate-pulse-slow flex-shrink-0"
                />
                <span>Custom Design Studio</span>
              </div>

              {/* Main heading */}
              <h1
                className="font-unbounded text-display-sm text-white fade-in-up"
                style={{ animationDelay: "0.15s" }}
              >
                Have A Design In Mind?
                <span className="block text-emerald-400">
                  Let's Make It Real
                </span>
              </h1>

              {/* Description */}
              <p
                className="max-w-xl text-body-sm text-slate-300 fade-in-up font-figtree"
                style={{ animationDelay: "0.3s" }}
              >
                If you have a design idea, we can bring it to life! Reach out to
                us with your concept, and our team will work with you to create
                a custom T-shirt that matches your vision. Choose from thousands
                of styles, colors, and sizes to make your unique design a
                reality.
              </p>

              {/* Features */}
              <div
                className="grid gap-6 sm:grid-cols-3 fade-in-up"
                style={{ animationDelay: "0.45s" }}
              >
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={index}
                      className="flex flex-col items-start space-y-3 p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 transition duration-300 hover:bg-white/10 hover:border-emerald-400/50"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                        <Icon size={20} />
                      </div>
                      <h3 className="font-poppins font-semibold text-white text-sm">
                        {feature.title}
                      </h3>
                      <p className="font-figtree text-caption text-slate-400">
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* CTA Button */}
              <div className="fade-in-up" style={{ animationDelay: "0.6s" }}>
                <button
                  onClick={handleDesignClick}
                  className="group inline-flex items-center justify-center gap-3 rounded-3xl bg-emerald-500 px-8 py-4 font-semibold text-white shadow-2xl shadow-emerald-500/25 transition duration-300 hover:bg-emerald-400 hover:shadow-emerald-400/30 hover:-translate-y-1 active:scale-95"
                >
                  <Palette size={20} className="flex-shrink-0" />
                  Start Designing
                  <ArrowRight
                    size={18}
                    className="flex-shrink-0 transition group-hover:translate-x-1"
                  />
                </button>
              </div>
            </div>

            {/* Right content - Interactive design preview */}
            {/* <div
              className="relative fade-in-up"
              style={{ animationDelay: "0.75s" }}
            > */}
            {/* <div className="relative mx-auto max-w-md">
                 Design canvas mockup 
                <div className="relative rounded-[3rem] border border-white/10 bg-slate-800/80 p-8 shadow-2xl shadow-black/30 backdrop-blur-xl">
                  <div className="space-y-6">
                    {/* Toolbar 
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex gap-1">
                          <div className="w-3 h-3 rounded-full bg-red-500"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                          <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                        <span className="text-sm text-slate-400">
                          Design Studio
                        </span>
                      </div>
                      <button className="rounded-lg bg-emerald-500/20 px-3 py-1 text-xs text-emerald-300">
                        Save
                      </button>
                    </div> */}

            {/* Canvas */}
            {/* <div className="relative aspect-square rounded-2xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                      <div className="text-center space-y-4">
                        <div className="text-6xl">🎨</div>
                        <p className="text-sm text-slate-400">
                          Your design here
                        </p>
                        <div className="flex justify-center gap-2">
                          <div className="w-4 h-4 rounded-full bg-red-500"></div>
                          <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                          <div className="w-4 h-4 rounded-full bg-green-500"></div>
                          <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
                        </div>
                      </div>

                      {/* Floating tools */}
            {/* <div className="absolute top-4 right-4 space-y-2">
                        <button className="block w-8 h-8 rounded-lg bg-slate-600 flex items-center justify-center text-slate-300 hover:bg-slate-500 transition">
                          <Upload size={16} />
                        </button>
                        <button className="block w-8 h-8 rounded-lg bg-slate-600 flex items-center justify-center text-slate-300 hover:bg-slate-500 transition">
                          <Palette size={16} />
                        </button>
                      </div> 
                    </div> */}

            {/* Actions
                    <div className="flex gap-3">
                      <button className="flex-1 rounded-lg bg-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-600 transition">
                        Preview
                      </button>
                      <button className="flex-1 rounded-lg bg-emerald-500 px-4 py-2 text-sm text-white hover:bg-emerald-400 transition">
                        Order Now
                      </button>
                    </div> */}
          </div>
        </div>

        {/* Floating badges */}
        {/* <div className="absolute -top-4 -right-4 rounded-2xl bg-emerald-500 px-3 py-2 text-sm font-semibold text-white shadow-lg animate-bounce">
                  Free Design Tool
                </div>
                <div
                  className="absolute -bottom-4 -left-4 rounded-2xl bg-pink-500 px-3 py-2 text-sm font-semibold text-white shadow-lg animate-bounce"
                  style={{ animationDelay: "1s" }}
                >
                  No Setup Fees
                </div> */}
      </div>
      {/* </div> */}
      {/* </div> */}
      {/* </div> */}
      {/* </div> */}
    </section>
  );
}

export default DesignYourOwn;
