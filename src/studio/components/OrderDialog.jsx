import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useCart } from "../../context/CartContext";
import { getGarment, SIZES, VIEWS } from "../data/garments";
import { renderSnapshot } from "../engine/snapshot";
import { createId } from "../state/elements";
import { useStudio } from "../state/studioContext";
import Dialog from "./Dialog";
import SnapshotImage from "./SnapshotImage";

export default function OrderDialog({ onClose }) {
  const { design } = useStudio();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState(null);
  const garment = getGarment(design.garmentId);
  const shown = design.elements.filter((el) => !el.hidden);
  const views = VIEWS.filter(({ id }) => shown.some((el) => el.view === id));
  const shared = { garmentId: garment.id, color: design.color.hex, elements: design.elements };

  const add = async () => {
    setAdding(true);
    try {
      const image = await renderSnapshot({ ...shared, view: views[0].id, width: 280, background: "#e4e1da" });
      addToCart({
        id: createId(),
        name: `Custom ${garment.name}`,
        price: garment.price,
        image,
        quantity,
        color: design.color.name,
        size,
        customDesign: {
          designId: design.id,
          garmentId: garment.id,
          color: design.color,
          printedViews: views.map((v) => v.id),
        },
      });
      toast.success("Added to your cart");
      navigate("/dashboard/cart");
    } catch (problem) {
      setError(problem.message);
      setAdding(false);
    }
  };

  return (
    <Dialog title="Size and quantity" onClose={onClose} width="36rem">
      <div className="space-y-6">
        <div className="flex gap-2 overflow-x-auto">
          {views.map(({ id, label }) => (
            <figure key={id} className="w-32 shrink-0 text-center text-xs text-(--muted)">
              <SnapshotImage {...shared} view={id} width={260} alt={`${label} of your design`} className="mb-1.5 rounded-xl bg-(--stage) p-2" />
              {label}
            </figure>
          ))}
          <div className="ml-2 min-w-40 self-center">
            <p className="font-semibold">Custom {garment.name}</p>
            <p className="mt-1 text-sm text-(--muted)">{design.color.name}</p>
            <p className="mt-1 text-sm text-(--muted)">GH₵ {garment.price.toFixed(2)} each</p>
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold">Size</p>
          <div className="grid grid-cols-6 gap-2">
            {SIZES.map((option) => (
              <button key={option} className="ct-tile h-11 text-sm font-semibold" aria-pressed={size === option} onClick={() => setSize(option)}>
                {option}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Quantity</p>
          <div className="flex items-center gap-2">
            <button className="ct-btn ct-btn-icon" aria-label="Fewer" disabled={quantity === 1} onClick={() => setQuantity(quantity - 1)}>
              <Minus size={16} />
            </button>
            <span className="w-8 text-center font-semibold tabular-nums" aria-live="polite">{quantity}</span>
            <button className="ct-btn ct-btn-icon" aria-label="More" disabled={quantity === 99} onClick={() => setQuantity(quantity + 1)}>
              <Plus size={16} />
            </button>
          </div>
        </div>
        {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
        <button className="ct-btn ct-btn-primary h-12 w-full" disabled={adding} onClick={add}>
          <ShoppingBag size={18} /> Add to cart, GH₵ {(garment.price * quantity).toFixed(2)}
        </button>
      </div>
    </Dialog>
  );
}
