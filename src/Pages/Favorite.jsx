import { Check, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import "../home.css";
import "../my-pages.css";
import EmptyRail from "../Component/EmptyRail";
import HeartButton from "../Component/HeartButton";
import SizePicker from "../Component/SizePicker";
import { useCart } from "../context/CartContext";
import { picturedColor, products } from "../data/products";
import { useFavorites } from "../hooks/useFavorites";
import { imageUrl, money } from "../utils/shop";

function FavoriteCard({ product }) {
  const { addToCart } = useCart();
  const [size, setSize] = useState("M");
  const [addedSize, setAddedSize] = useState(null);
  const added = addedSize === size;

  const add = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      color: picturedColor(product),
      size,
    });
    setAddedSize(size);
  };

  return (
    <li className="shirt-card">
      <Link to={`/dashboard/product/${product.id}`}>
        <img
          src={imageUrl(product.image)}
          alt={`${product.name} T-shirt`}
          loading="lazy"
          className="favorite-image"
        />
        <span className="shirt-card-top">
          <span className="shirt-card-name">{product.name}</span>
          <span className="shirt-card-price">{money(product.price)}</span>
        </span>
      </Link>
      <HeartButton product={product} />

      <SizePicker
        name={`size-${product.id}`}
        legend={`Size for ${product.name}`}
        sizes={product.sizes}
        value={size}
        onChange={setSize}
      />

      {added ? (
        <Link to="/dashboard/cart" className="home-button is-line">
          <Check size={18} />
          Added, view cart
        </Link>
      ) : (
        <button type="button" onClick={add} className="home-button is-ink">
          <ShoppingBag size={18} />
          Add to cart
        </button>
      )}
    </li>
  );
}

export default function Favorite() {
  const { favorites } = useFavorites();
  const saved = favorites
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  return (
    <section className="my-page">
      <div className="home-wrap">
        <header className="my-head">
          <h1>Favorites</h1>
          {saved.length > 0 && (
            <p>
              {saved.length} saved {saved.length === 1 ? "shirt" : "shirts"}
            </p>
          )}
        </header>

        {saved.length === 0 ? (
          <EmptyRail
            title="No favorites yet"
            text="Tap the heart on any shirt and it will hang here until you want it."
          />
        ) : (
          <ul className="shelf-grid">
            {saved.map((product) => (
              <FavoriteCard key={product.id} product={product} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
