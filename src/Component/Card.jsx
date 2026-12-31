import { Link } from "react-router-dom";
import { imageUrl, money } from "../utils/shop";
import HeartButton from "./HeartButton";
import LazyImage from "./LazyImage";

export default function ProductCard({ product }) {
  return (
    <div className="shirt-card">
      <Link to={`/dashboard/product/${product.id}`}>
        <LazyImage
          src={imageUrl(product.image)}
          srcSet={
            product.smallImage &&
            `/${product.smallImage} 400w, /${product.image} 800w`
          }
          sizes="(min-width: 1024px) 300px, 50vw"
          alt={`${product.name} T-shirt`}
        />
        <span className="shirt-card-top">
          <span className="shirt-card-name">{product.name}</span>
          <span className="shirt-card-price">{money(product.price)}</span>
        </span>
      </Link>
      <HeartButton product={product} />
    </div>
  );
}
