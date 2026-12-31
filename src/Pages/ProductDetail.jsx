import {
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  RotateCcw,
  Shirt,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import "../home.css";
import "../my-pages.css";
import ProductCard from "../Component/Card";
import EmptyRail from "../Component/EmptyRail";
import SizePicker from "../Component/SizePicker";
import Stepper from "../Component/Stepper";
import { useCart } from "../context/CartContext";
import { catalog, departmentOf, departmentOptions } from "../data/catalog";
import { picturedColor, products } from "../data/products";
import { useFavorites } from "../hooks/useFavorites";
import { imageUrl, money } from "../utils/shop";

const promises = [
  { icon: Shirt, text: "100% organic cotton" },
  { icon: Truck, text: "Delivered in 5 to 7 business days" },
  { icon: RotateCcw, text: "30-day returns" },
];

function ProductView({ product }) {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(null);
  const saved = isFavorite(product.id);
  const color = picturedColor(product);
  const department = departmentOptions.find(
    ({ id }) => id === departmentOf(product),
  );
  const shopLink = `/dashboard?department=${department.id}`;
  const similar = catalog
    .filter(
      (item) =>
        departmentOf(item) === department.id && item.image !== product.image,
    )
    .slice(0, 4);

  const add = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
      color,
      size,
    });
    setAdded(`${quantity} × size ${size} added to your cart.`);
  };

  return (
    <>
      <Link to={shopLink} className="back-link">
        <ArrowLeft size={18} />
        {department.name}
      </Link>

      <div className="product">
        <div className="product-photo">
          <img src={imageUrl(product.image)} alt={`${product.name} T-shirt`} />
        </div>

        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="product-price">{money(product.price)}</p>
          <p className="product-text">{product.description}</p>
          <p>
            <strong>Color</strong> {color}
          </p>

          <SizePicker
            name="size"
            legend="Size"
            showLegend
            sizes={product.sizes}
            value={size}
            onChange={setSize}
          />

          <div className="product-buy">
            <Stepper value={quantity} onChange={setQuantity} label="Quantity" />
            <button type="button" onClick={add} className="home-button is-ink">
              <ShoppingBag size={18} />
              Add to cart
            </button>
            <button
              type="button"
              className="product-heart"
              aria-label="Save to favorites"
              aria-pressed={saved}
              onClick={() => toggleFavorite(product.id)}
            >
              <Heart size={20} fill={saved ? "currentColor" : "none"} />
            </button>
          </div>

          <div role="status">
            {added && (
              <p className="product-added">
                <Check size={18} />
                {added}
                <Link to="/dashboard/cart">View cart</Link>
              </p>
            )}
          </div>

          <ul className="product-promises">
            {promises.map((promise) => (
              <li key={promise.text}>
                <promise.icon size={20} />
                {promise.text}
              </li>
            ))}
          </ul>

          <Link to="/dashboard/design" className="product-design">
            Want your own words on it? Design a shirt
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <section className="shelf product-similar">
        <div className="shelf-head">
          <h2>More {department.name}</h2>
          <Link to={shopLink}>
            Shop all
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="shelf-grid">
          {similar.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  return (
    <section className="my-page">
      <div className="home-wrap">
        {product ? (
          // The key starts size and quantity fresh for every shirt.
          <ProductView key={product.id} product={product} />
        ) : (
          <EmptyRail
            title="Product not found"
            text="This shirt isn't on the rail anymore."
          />
        )}
      </div>
    </section>
  );
}
