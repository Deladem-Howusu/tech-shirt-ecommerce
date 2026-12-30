import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ProductCard({
  image,
  title,
  price,
  isTopItem = false,
  product,
}) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/dashboard/product/${product.id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="group w-full h-fit rounded-3xl border border-white/10 bg-slate-900/50 shadow-2xl shadow-black/20 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:cursor-pointer"
    >
      <div className="relative flex h-56 items-center justify-center rounded-t-3xl bg-[#959384] p-4">
        <button className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 transition hover:bg-violet-600">
          <Heart
            size={16}
            className="text-violet-400 transition group-hover:text-white"
          />
        </button>

        {isTopItem && (
          <span className="absolute left-3 top-3 rounded-full bg-emerald-400 px-3 py-1 text-[11px] font-semibold text-slate-950">
            Top item
          </span>
        )}

        <img
          src={image}
          alt={title}
          className="max-h-full max-w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="px-5 py-4 text-center">
        <h3 className="truncate text-sm font-semibold text-slate-100 gotesk">
          {title}
        </h3>
        <p className="mt-2 text-xs text-slate-400">{product.description}</p>
        <div className="mt-4 flex justify-center">
          <span className="rounded-full bg-emerald-500/15 px-4 py-2 text-sm font-semibold text-emerald-200">
            GH₵ {price}
          </span>
        </div>
      </div>
    </div>
  );
}
