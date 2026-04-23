import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getJerseys } from "../services/jerseyService";
import { useCart } from "../context/CartContext";

function Product() {
  const { id } = useParams();
  const [jersey, setJersey] = useState(null);
  const { addItem } = useCart();

  useEffect(() => {
    getJerseys().then((res) => {
      const found = res.data.find((j) => String(j._id) === String(id));
      setJersey(found);
    });
  }, [id]);

  if (!jersey) {
    return (
      <div className="bg-brand-bg min-h-screen text-brand-text p-10">
        <p className="text-brand-muted">Loading product...</p>
      </div>
    );
  }

  return (
    <div className="bg-brand-bg min-h-screen text-brand-text">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-12">
        <div className="bg-brand-surface border border-brand-border overflow-hidden shadow-card">
          <img
            src={jersey.image || "https://via.placeholder.com/500"}
            alt={jersey.name}
            className="w-full h-[500px] object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-brand-primary uppercase tracking-[0.18em] text-[11px] font-semibold mb-3">
            Official Club Edition
          </p>
          <h1 className="text-3xl md:text-5xl font-black mb-4 leading-tight">{jersey.name}</h1>

          <p className="text-brand-muted mb-2">Team: {jersey.team}</p>

          <p className="text-3xl text-brand-primary font-extrabold mb-6">${jersey.price}</p>

          <p className="text-brand-muted mb-6 leading-relaxed">
            Premium football jersey crafted for comfort and style on match day. Breathable materials and a tailored fit make it perfect for both stadium and streetwear.
          </p>

          <ul className="text-sm text-brand-muted space-y-2 mb-8">
            <li>- Moisture-wicking performance fabric</li>
            <li>- Embroidered crest and sponsor details</li>
            <li>- Fast shipping and easy returns</li>
          </ul>

          <button
            onClick={() => addItem(jersey, 1)}
            className="w-fit bg-brand-primary text-white px-7 py-3 rounded-sm text-sm uppercase tracking-wide font-bold hover:bg-brand-primary-strong transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Product;