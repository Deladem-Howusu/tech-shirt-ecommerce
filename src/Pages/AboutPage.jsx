import {
  ArrowRight,
  HeartHandshake,
  PackageCheck,
  ShieldCheck,
  Shirt,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../home.css";
import "../my-pages.css";
import { catalog, departmentOptions } from "../data/catalog";

const rail = ["genius", "objection", "future-teacher"];

const values = [
  {
    icon: ShieldCheck,
    title: "Campus-safe quality",
    text: "Durable fabric and long-lasting print, so your design stays vibrant.",
  },
  {
    icon: PackageCheck,
    title: "Fast delivery",
    text: "Free delivery on UCC campus, with your order's progress in one place.",
  },
  {
    icon: HeartHandshake,
    title: "Student-first support",
    text: "Planning a custom order or shirts for a whole club? We'll guide you through it.",
  },
];

const stats = [
  { value: catalog.length, label: "shirts in the shop" },
  { value: departmentOptions.length, label: "departments covered" },
  { value: "4.9/5", label: "student satisfaction" },
];

const steps = [
  {
    title: "Create your design",
    text: "Add text, a graphic or your own artwork, and see it on the shirt right away.",
  },
  {
    title: "Place your order",
    text: "Pick a size and quantity, then check out with mobile money.",
  },
  {
    title: "Receive it on campus",
    text: "We bring it to your hall. One shirt or the whole club's.",
  },
];

function AboutPage() {
  return (
    <div className="my-page about">
      <header className="about-hero">
        <div className="home-wrap">
          <div>
            <h1>Wear your story. Own your campus.</h1>
            <p>
              CampusTees helps students make shirts for their departments, clubs
              and events, without needing a designer.
            </p>
          </div>
          <div className="about-rail">
            {rail.map((name) => (
              <img
                key={name}
                src={`/home/${name}.webp`}
                alt=""
                width="800"
                height="1200"
              />
            ))}
          </div>
        </div>
      </header>

      <section className="home-wrap about-why">
        <div>
          <h2>Designed for campus life</h2>
          <p>
            Matching club shirts, a tee for one event, or a bold personal
            statement: whatever the idea, it should be easy to put on a shirt
            and good enough to keep wearing.
          </p>
          <dl className="about-stats">
            {stats.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ul>
          {values.map((value) => (
            <li key={value.title}>
              <value.icon size={26} />
              <div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="about-steps">
        <div className="home-wrap">
          <h2>From idea to your hall</h2>
          <ol>
            {steps.map((step, index) => (
              <li key={step.title}>
                <span aria-hidden="true">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="hero-actions">
            <Link to="/dashboard/design" className="home-button is-gold">
              <Shirt size={18} />
              Start designing
            </Link>
            <Link to="/dashboard" className="home-button is-light">
              Browse the shop
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
