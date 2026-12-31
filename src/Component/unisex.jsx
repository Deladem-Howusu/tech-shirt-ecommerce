import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { shelves } from "../data/homeShelves";
import HeartButton from "./HeartButton";
import LazyImage from "./LazyImage";

function ShirtCard({ shirt }) {
  return (
    <div className="shirt-card">
      <Link to={`/dashboard/product/${shirt.id}`}>
        <LazyImage
          src={`/${shirt.image}`}
          srcSet={
            shirt.smallImage && `/${shirt.smallImage} 400w, /${shirt.image} 800w`
          }
          sizes="(min-width: 1024px) 300px, 50vw"
          alt={`${shirt.name} T-shirt`}
        />
        <span className="shirt-card-top">
          <span className="shirt-card-name">{shirt.name}</span>
          <span className="shirt-card-price">GH₵{shirt.price.toFixed(2)}</span>
        </span>
        {/* <span className="shirt-card-text">{shirt.description}</span> */}
      </Link>
      <HeartButton product={shirt} />
    </div>
  );
}

function Unisex() {
  return (
    <main className="home-wrap shelves">
      {shelves.map((shelf) => (
        <section
          key={shelf.id}
          id={shelf.id}
          className="shelf"
          aria-labelledby={`${shelf.id}-title`}
        >
          <div className="shelf-head">
            <div>
              <h2 id={`${shelf.id}-title`}>{shelf.name}</h2>
              <p>{shelf.line}</p>
            </div>
            <Link to={shelf.shopLink} aria-label={`Shop ${shelf.name}`}>
              Shop all
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="shelf-grid">
            {shelf.shirts.map((shirt) => (
              <ShirtCard key={shirt.id} shirt={shirt} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}

export default Unisex;
