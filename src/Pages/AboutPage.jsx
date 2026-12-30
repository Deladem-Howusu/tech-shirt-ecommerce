import {
  Sparkle,
  ShieldCheck,
  PackageCheck,
  HeartHandshake,
  Users,
  Rocket,
} from "lucide-react";

const values = [
  {
    id: 1,
    icon: ShieldCheck,
    title: "Campus-safe quality",
    description:
      "Every shirt is crafted with durable fabric and printed for long-lasting colors, so your campus designs stay vibrant.",
  },
  {
    id: 2,
    icon: PackageCheck,
    title: "Fast delivery",
    description:
      "From order to delivery, we keep it smooth and fast for UCC students with clear tracking and campus pickup options.",
  },
  {
    id: 3,
    icon: HeartHandshake,
    title: "Student-first support",
    description:
      "Need help with a custom order or a bulk club shipment? Our team is here to guide you every step of the way.",
  },
];

const stats = [
  { id: 1, value: "4.9/5", label: "Student satisfaction" },
  { id: 2, value: "250+", label: "Custom campus designs" },
  { id: 3, value: "100%", label: "Secure checkout" },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.14),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(236,72,153,0.14),transparent_25%)] pointer-events-none" />
        <section className="relative mx-auto max-w-6xl text-center">
          <div className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300 shadow-lg shadow-emerald-500/10">
            <Sparkle
              size={18}
              className="animate-pulse-slow text-emerald-300"
            />
            <span>About CampusTees</span>
          </div>
          <h1 className="unbounded mt-6 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl fade-in-up">
            Wear your story. Own your campus.
          </h1>
          <p
            className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300 fade-in-up"
            style={{ animationDelay: "0.15s" }}
          >
            CampusTees empowers students to create custom apparel for clubs,
            events, and campus life with effortless design tools, fast
            fulfillment, and community-first support.
          </p>
        </section>

        <section className="mx-auto mt-16 grid max-w-6xl gap-6 xl:grid-cols-3">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={value.id}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 p-8 text-left shadow-2xl shadow-black/20 transition duration-500 hover:-translate-y-2 hover:border-emerald-400/40 hover:bg-slate-900"
                style={{
                  animation: `fadeInUp 0.8s ease forwards`,
                  animationDelay: `${index * 0.12}s`,
                  opacity: 0,
                }}
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-emerald-500/10 text-emerald-300 shadow-lg shadow-emerald-500/10 transition duration-500 group-hover:bg-emerald-500/20">
                  <Icon size={26} />
                </div>
                <h2 className="text-xl font-semibold text-white">
                  {value.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {value.description}
                </p>
                <div className="pointer-events-none absolute -right-10 top-10 h-32 w-32 rounded-full bg-emerald-500/10 blur-3xl" />
              </div>
            );
          })}
        </section>
      </div>

      <section className="bg-slate-900/80 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">
              Why CampusTees
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Designed for campus life, built for every student.
            </h2>
            <p className="max-w-xl text-slate-300 leading-8">
              Whether you want matching club shirts, a custom event tee, or a
              bold personal statement, CampusTees makes it easy to bring your
              ideas to life. We combine fast delivery, easy ordering, and
              thoughtful support so your next drop feels polished and
              professional.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-100 backdrop-blur-xl transition hover:border-emerald-400/30 hover:bg-white/10">
                <div className="flex items-center gap-3 text-emerald-300">
                  <Rocket size={20} />
                  <span className="font-semibold">Design in minutes</span>
                </div>
                <p className="mt-3 text-sm text-slate-300">
                  Easy templates and upload tools that keep your design process
                  smooth.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-100 backdrop-blur-xl transition hover:border-emerald-400/30 hover:bg-white/10">
                <div className="flex items-center gap-3 text-emerald-300">
                  <Users size={20} />
                  <span className="font-semibold">Community fuelled</span>
                </div>
                <p className="mt-3 text-sm text-slate-300">
                  We support clubs, departments, and events with custom orders
                  and campus pickup plans.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-4xl border border-white/10 bg-emerald-500/5 p-8 shadow-2xl shadow-black/20">
            <div className="space-y-6">
              {stats.map((stat) => (
                <div
                  key={stat.id}
                  className="rounded-3xl border border-white/5 bg-slate-950/80 p-5 transition hover:border-emerald-400/30 hover:bg-slate-900/95"
                >
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                  <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">
            Interactive experience
          </p>
          <h3 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Start your next campus drop with confidence.
          </h3>
          <p className="mx-auto mt-5 max-w-2xl text-slate-300 leading-8">
            Join the growing community of UCC students who choose CampusTees for
            quality, creativity, and a truly personal campus brand.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="group rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-8 text-left shadow-2xl shadow-black/10 transition duration-500 hover:-translate-y-2 hover:border-emerald-400/40 hover:bg-slate-900">
              <p className="text-lg font-semibold text-white">
                Create your design
              </p>
              <p className="mt-3 text-sm text-slate-400">
                Choose a template, add logos, and preview your tee instantly.
              </p>
            </div>
            <div className="group rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-8 text-left shadow-2xl shadow-black/10 transition duration-500 hover:-translate-y-2 hover:border-emerald-400/40 hover:bg-slate-900">
              <p className="text-lg font-semibold text-white">
                Review and approve
              </p>
              <p className="mt-3 text-sm text-slate-400">
                See your artwork on mockups and request changes before ordering.
              </p>
            </div>
            <div className="group rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-8 text-left shadow-2xl shadow-black/10 transition duration-500 hover:-translate-y-2 hover:border-emerald-400/40 hover:bg-slate-900">
              <p className="text-lg font-semibold text-white">
                Receive on campus
              </p>
              <p className="mt-3 text-sm text-slate-400">
                Fast delivery and pickup make group orders effortless.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
