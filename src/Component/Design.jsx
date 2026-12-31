import { ArrowRight, Eye, Palette, Upload } from "lucide-react";
import { Link } from "react-router-dom";
import LazyImage from "./LazyImage";

const features = [
  { icon: Upload, text: "Upload your own artwork or start with text" },
  { icon: Palette, text: "Dye the garment any color you like" },
  { icon: Eye, text: "See front, back and sides before you order" },
];

function DesignYourOwn() {
  return (
    <section className="studio-band">
      <div className="home-wrap studio-band-inner">
        <div>
          <h2>Department not here? Design it.</h2>
          <p>
            Open the studio, pick a T-shirt, hoodie, sweatshirt or polo, and put
            your own idea on it.
          </p>
          <ul>
            {features.map((feature) => (
              <li key={feature.text}>
                <feature.icon size={20} />
                {feature.text}
              </li>
            ))}
          </ul>
          <Link to="/dashboard/design" className="home-button is-gold">
            Start designing
            <ArrowRight size={18} />
          </Link>
        </div>
        <div className="studio-band-art">
          <LazyImage src="/studio/hoodie/front.webp" alt="Blank hoodie" />
          <LazyImage src="/studio/tee/front.webp" alt="Blank T-shirt" />
        </div>
      </div>
    </section>
  );
}

export default DesignYourOwn;
