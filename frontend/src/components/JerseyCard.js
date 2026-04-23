import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function JerseyCard({ jersey, onDelete }) {
  const { addItem } = useCart();

  return (
    <article className="group overflow-hidden border border-brand-border bg-brand-surface shadow-card hover:shadow-cardHover hover:-translate-y-1 transition duration-300">
      <div className="relative overflow-hidden">
        <span className="absolute left-3 top-3 z-10 bg-brand-primary/95 text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wide">
          Match Day
        </span>
        <img
          src={jersey.image || "https://via.placeholder.com/300"}
          alt={jersey.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
          <Link to={`/product/${jersey._id}`} className="bg-white text-black px-4 py-2 rounded-sm font-medium text-sm">
            View Product
          </Link>
        </div>
      </div>

      <div className="p-4">
        <p className="text-[11px] uppercase tracking-wider text-brand-muted mb-1">{jersey.team}</p>
        <h3 className="font-bold text-[17px] text-brand-text mb-1 leading-snug">{jersey.name}</h3>
        <p className="text-brand-primary text-[22px] font-extrabold">${jersey.price}</p>

        <div className="mt-4 flex flex-wrap gap-2 items-center">
          <Link
            to={`/product/${jersey._id}`}
            className="bg-brand-text text-white px-4 py-2 rounded-sm text-xs uppercase tracking-wide font-semibold hover:opacity-90 transition"
          >
            View
          </Link>

          {onDelete && (
            <button
              onClick={() => onDelete(jersey._id)}
              className="text-rose-600 text-sm hover:text-rose-700"
            >
              Delete
            </button>
          )}

          <button
            onClick={() => addItem(jersey, 1)}
            className="bg-brand-primary text-white px-4 py-2 rounded-sm text-xs uppercase tracking-wide font-semibold hover:bg-brand-primary-strong transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default JerseyCard;