import { ArrowRight, Shirt } from "lucide-react";
import { Link } from "react-router-dom";

// Cut-out shirts on the rail. Each one jumps to its department.
const rail = [
  { image: "genius", department: "chemistry", label: "Chemistry" },
  { image: "at-rest", department: "physics", label: "Physics" },
  { image: "objection", department: "law", label: "Law" },
  { image: "future-teacher", department: "education", label: "Education" },
  { image: "almost-a-doctor", department: "medicine", label: "Medicine" },
];

function Hero() {
  return (
    <header className="hero">
      <div className="hero-rail">
        {rail.map((shirt, index) => (
          <a
            key={shirt.image}
            href={`#${shirt.department}`}
            className="hero-shirt"
            style={{ "--i": index }}
          >
            <img
              src={`/home/${shirt.image}.webp`}
              alt={`${shirt.label} T-shirt`}
              width="800"
              height="1200"
            />
          </a>
        ))}
      </div>

      <div className="home-wrap hero-copy">
        <h1>Wear your identity</h1>
        <div>
          <p>Find yours on the rail, or design one from scratch.</p>
          <div className="hero-actions">
            <Link to="/dashboard" className="home-button is-ink">
              Shop the collection
              <ArrowRight size={18} />
            </Link>
            <Link to="/dashboard/design" className="home-button is-line">
              {/* <Shirt size={18} /> */}
              Design your own
            </Link>
          </div>
          <p className="hero-proof">
            500+ happy students, 50+ designs, 4.9★ student rating
          </p>
        </div>
      </div>
    </header>
  );
}

export default Hero;
