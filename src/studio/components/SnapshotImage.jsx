import { useSnapshot } from "./useSnapshot";

const NO_ELEMENTS = [];

export default function SnapshotImage({
  garmentId, view = "front", color, elements = NO_ELEMENTS, width = 240, delay, alt = "", className = "",
}) {
  const url = useSnapshot({ garmentId, view, color, elements, width }, delay);
  return (
    <span className={`block aspect-[6/7] ${className}`}>
      {url && <img src={url} alt={alt} draggable={false} className="ct-enter h-full w-full object-contain" />}
    </span>
  );
}
