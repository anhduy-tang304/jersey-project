import { Link } from "react-router-dom";
import { COLLECTION_OPTIONS } from "../config/collections";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-brand-surface/95 backdrop-blur">
      <div className="bg-brand-text text-center text-[11px] font-semibold tracking-wide py-2 text-white">
        FREE SHIPPING OVER $120 | NEW DROPS DAILY
      </div>

      <div className="max-w-7xl mx-auto px-6 py-2.5 flex justify-between items-center border-b border-brand-border">
        <div className="hidden md:flex items-center gap-4 text-[11px] text-brand-muted">
          <span>My Account</span>
          <span>Sell shirts</span>
          <span>Contact Us</span>
        </div>
        <div className="text-[11px] text-brand-muted md:ml-auto">$ USD</div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-3.5 flex justify-between items-center">
        <Link to="/" className="text-[28px] font-black tracking-tight text-brand-text">
          CLASSIC <span className="text-brand-primary">FTBL</span>
        </Link>

        <div className="hidden lg:flex flex-1 max-w-xl mx-8">
          <input
            className="w-full bg-brand-bg border border-brand-border rounded-md px-4 py-2 text-sm text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-primary"
            placeholder="Search clubs, leagues, players..."
          />
        </div>

        <div className="flex items-center gap-4 text-brand-muted">
          <button className="hover:text-brand-text transition" aria-label="Search">
            🔍
          </button>
          <Link to="/cart" className="hover:text-brand-text transition relative" aria-label="Cart">
            🛒
            {itemCount > 0 ? (
              <span className="absolute -top-2 -right-3 bg-brand-primary text-white rounded-full text-[10px] min-w-[18px] h-[18px] px-1 flex items-center justify-center font-bold">
                {itemCount}
              </span>
            ) : null}
          </Link>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-6 py-2.5 flex flex-wrap gap-5 text-[13px] font-semibold text-brand-muted uppercase tracking-wide">
        <Link to="/" className="hover:text-brand-text transition">New In</Link>
        <Link to="/" className="hover:text-brand-text transition">Vault</Link>
        <Link to="/" className="hover:text-brand-text transition">Weekly Deals</Link>
        <Link to="/" className="hover:text-brand-text transition">Mystery</Link>
        <Link to="/" className="hover:text-brand-text transition">Price Drops</Link>
        {COLLECTION_OPTIONS.map((collection) => (
          <Link
            key={collection.value}
            to={`/collection/${collection.value}`}
            className="hover:text-brand-text transition"
          >
            {collection.label}
          </Link>
        ))}
        <Link to="/admin" className="hover:text-brand-text transition">Admin</Link>
      </nav>
    </header>
  );
}

export default Navbar;