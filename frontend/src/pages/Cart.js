import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  return (
    <div className="bg-brand-bg min-h-screen text-brand-text">
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-black mb-2">Shopping Cart</h1>
        <p className="text-brand-muted mb-8">Review items before checkout.</p>

        {items.length === 0 ? (
          <div className="border border-brand-border bg-brand-surface p-8">
            <p className="font-semibold mb-2">Your cart is empty.</p>
            <Link
              to="/"
              className="inline-block mt-3 bg-brand-primary text-white px-4 py-2 text-xs uppercase tracking-wide font-bold"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr,340px] gap-6 items-start">
            <div className="space-y-4">
              {items.map((item) => (
                <article
                  key={item.productId}
                  className="border border-brand-border bg-brand-surface p-4 grid grid-cols-[100px,1fr] sm:grid-cols-[120px,1fr] gap-4"
                >
                  <img
                    src={item.image || "https://via.placeholder.com/200x200?text=No+Image"}
                    alt={item.name}
                    className="w-full h-24 sm:h-28 object-cover border border-brand-border"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-wide text-brand-muted">{item.team}</p>
                    <h2 className="font-bold text-lg leading-tight">{item.name}</h2>
                    <p className="text-brand-primary font-extrabold mt-1">${item.price.toFixed(2)}</p>

                    <div className="mt-3 flex flex-wrap gap-2 items-center">
                      <label className="text-xs uppercase tracking-wide text-brand-muted">
                        Qty
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.productId, e.target.value)}
                        className="w-16 border border-brand-border bg-brand-bg px-2 py-1 text-sm"
                      />
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="text-rose-600 text-xs uppercase tracking-wide font-semibold"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="border border-brand-border bg-brand-surface p-5 lg:sticky lg:top-36">
              <h3 className="text-lg font-black mb-4">Order Summary</h3>
              <div className="flex justify-between text-sm mb-3">
                <span className="text-brand-muted">Subtotal</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <p className="text-xs text-brand-muted mb-5">
                Shipping and taxes are calculated at checkout.
              </p>
              <button className="w-full bg-brand-primary text-white px-4 py-3 text-xs uppercase tracking-wide font-bold">
                Proceed to Checkout
              </button>
              <button
                onClick={clearCart}
                className="w-full mt-2 bg-brand-text text-white px-4 py-3 text-xs uppercase tracking-wide font-bold"
              >
                Clear Cart
              </button>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}

export default Cart;
