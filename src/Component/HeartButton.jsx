import { Heart } from "lucide-react";
import { useFavorites } from "../hooks/useFavorites";

function HeartButton({ product }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(product.id);

  return (
    <button
      type="button"
      className="heart-button"
      aria-label={`Save ${product.name} to favorites`}
      aria-pressed={saved}
      onClick={(event) => {
        // Some cards are clickable as a whole.
        event.stopPropagation();
        toggleFavorite(product.id);
      }}
    >
      <Heart size={18} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}

export default HeartButton;
