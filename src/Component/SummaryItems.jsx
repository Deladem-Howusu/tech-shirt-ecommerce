import { imageUrl, money } from "../utils/shop";

function SummaryItems({ items }) {
  return (
    <ul className="summary-items">
      {items.map((item) => (
        <li key={`${item.id}-${item.color}-${item.size}`}>
          <img src={imageUrl(item.image)} alt="" className="thumb" />
          <div>
            <p>{item.name}</p>
            <small>
              {item.color}, size {item.size}, × {item.quantity}
            </small>
          </div>
          <span>{money(item.price * item.quantity)}</span>
        </li>
      ))}
    </ul>
  );
}

export default SummaryItems;
