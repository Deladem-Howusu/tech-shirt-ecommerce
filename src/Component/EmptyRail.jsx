import { Link } from "react-router-dom";

/** Empty state: one blank shirt left on the rail. */
function EmptyRail({
  title,
  text,
  action = "Browse the shop",
  to = "/dashboard",
  onAction,
}) {
  return (
    <div className="empty-rail">
      <img src="/home/blank.webp" alt="" width="480" height="720" />
      <div>
        <h2>{title}</h2>
        <p>{text}</p>
        {onAction ? (
          <button
            type="button"
            onClick={onAction}
            className="home-button is-ink"
          >
            {action}
          </button>
        ) : (
          <Link to={to} className="home-button is-ink">
            {action}
          </Link>
        )}
      </div>
    </div>
  );
}

export default EmptyRail;
