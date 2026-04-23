import { useEffect, useState } from "react";
import { getJerseys, deleteJersey } from "../services/jerseyService";
import JerseyCard from "../components/JerseyCard";
import { Link } from "react-router-dom";
import { COLLECTION_OPTIONS } from "../config/collections";

function Home() {
  const [jerseys, setJerseys] = useState([]);

  const loadData = () => {
    getJerseys().then(res => setJerseys(res.data));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    await deleteJersey(id);
    loadData();
  };

  const promoCards = [
    {
      title: "Manchester United 1990-92 Collection",
      copy: "Recreating one of the club's most iconic eras with official reissue detail.",
      cta: "Shop Now",
    },
    {
      title: "Classic Clearance",
      copy: "Up to 35% off selected classics with 350+ products newly added.",
      cta: "Shop Clearance",
    },
    {
      title: "adidas Price Drops",
      copy: "Save over 50% off RRP on selected current-season releases.",
      cta: "View Deals",
    },
  ];

  const collectionItemMap = {
    classic: ["Legends", "Best of Classic", "Deadstock", "Player Issue"],
    "current-season": ["Price Drops", "Authentic", "Long Sleeve", "Anniversary"],
    clearance: ["Warehouse Clearance", "International Teams", "Under $45", "Long Sleeve"],
  };

  return (
    <div className="bg-brand-bg text-brand-text">
      <section className="relative h-[500px] border-b border-brand-border">
        <img
          src="https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=1800&q=80"
          className="w-full h-full object-cover"
          alt="Football stadium under lights"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/20" />
        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-12 lg:px-20">
          <p className="uppercase tracking-[0.22em] text-brand-primary font-semibold mb-3 text-[11px]">
            Classic Football Shirts
          </p>
          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-4 max-w-3xl">
            Retro Vintage Football Shirts And Current Season Drops
          </h1>
          <p className="text-brand-muted mb-8 max-w-xl text-sm md:text-base">
            Shop classic, vault, mystery, and weekly deals inspired by the biggest football shirt catalogues in the world.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-brand-primary text-white px-7 py-3 rounded-sm text-xs uppercase tracking-wide font-bold hover:bg-brand-primary-strong transition">
              Shop Now
            </button>
            <button className="border border-brand-border px-7 py-3 rounded-sm text-xs uppercase tracking-wide font-semibold hover:border-brand-text transition">
              Weekly Deals
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <section className="grid md:grid-cols-3 gap-4 py-10">
          {promoCards.map((card) => (
            <article key={card.title} className="bg-brand-surface border border-brand-border p-6 shadow-card">
              <p className="text-[11px] uppercase tracking-wide text-brand-muted mb-2">Featured Campaign</p>
              <h3 className="text-xl font-bold mb-3 leading-snug">{card.title}</h3>
              <p className="text-brand-muted text-sm mb-6">{card.copy}</p>
              <button className="text-brand-primary text-xs uppercase tracking-wide font-semibold hover:text-brand-primary-strong transition">{card.cta}</button>
            </article>
          ))}
        </section>

        <section className="mt-2">
          <div className="flex items-end justify-between mb-6">
            <h2 className="text-[30px] font-black">Recent Added Products</h2>
            <button className="text-brand-primary text-xs uppercase tracking-wide hover:text-brand-primary-strong font-semibold transition">
              View all
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {jerseys.map((j) => (
              <JerseyCard key={j._id} jersey={j} onDelete={handleDelete} />
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-[30px] font-black mb-6">Shop Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COLLECTION_OPTIONS.map((group) => (
              <div key={group.value} className="border border-brand-border bg-brand-surface p-6">
                <p className="text-xl font-black mb-4">{group.label}</p>
                <div className="flex flex-wrap gap-2">
                  {(collectionItemMap[group.value] || []).map((item) => (
                    <span key={item} className="text-xs uppercase tracking-wide bg-brand-bg border border-brand-border rounded-sm px-3 py-1 text-brand-text">
                      {item}
                    </span>
                  ))}
                </div>
                <Link to={`/collection/${group.value}`} className="inline-block mt-5 text-brand-primary text-xs uppercase tracking-wide font-semibold">
                  Shop Collection
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 grid lg:grid-cols-2 gap-6">
          <div className="border border-brand-border bg-brand-surface p-6">
            <p className="text-xs uppercase tracking-widest text-brand-muted mb-3">Weekly Deals</p>
            <h3 className="text-2xl font-black mb-2">Ajax, Germany, Juventus And More</h3>
            <p className="text-brand-muted mb-6">00 Days : 00 Hrs : 00 Mins : 00 Secs</p>
            <button className="bg-brand-primary text-white px-5 py-2 rounded-sm text-xs uppercase tracking-wide font-semibold hover:bg-brand-primary-strong transition">
              Shop Weekly Deals
            </button>
          </div>
          <div className="border border-brand-border bg-brand-surface p-6">
            <p className="text-xs uppercase tracking-widest text-brand-muted mb-3">Join The Club</p>
            <h3 className="text-2xl font-black mb-2">250K+ Members</h3>
            <p className="text-brand-muted mb-6">Exclusive perks, early access to sales, event invites and personalized picks.</p>
            <div className="flex gap-3">
              <input className="flex-1 bg-brand-bg border border-brand-border rounded-sm px-4 py-2 text-sm" placeholder="Email address" />
              <button className="bg-brand-primary text-white px-5 py-2 rounded-sm text-xs uppercase tracking-wide font-semibold">Join</button>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold mb-4">Trending Searches</h2>
          <div className="flex flex-wrap gap-2">
            {["Lincoln City", "Brighton", "Bayern Munich", "Liverpool", "Ronaldinho", "Mystery", "adidas World Cup Kit"].map((tag) => (
              <span
                key={tag}
                className="bg-brand-surface border border-brand-border px-3 py-1 rounded-sm text-xs uppercase tracking-wide text-brand-text"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-12 pb-16">
          <h2 className="text-xl font-bold mb-4">Popular Leagues</h2>
          <div className="flex flex-wrap gap-3">
            {["Premier League", "La Liga", "Serie A", "Bundesliga", "Ligue 1", "MLS"].map((league) => (
              <button
                key={league}
                className="bg-brand-text text-white px-4 py-2 rounded-sm text-xs uppercase tracking-wide font-semibold hover:opacity-90 transition"
              >
                {league}
              </button>
            ))}
          </div>
        </section>

        <section className="pb-20">
          <h2 className="text-xl font-bold mb-4">Shop By Legends</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {["David Beckham", "Lionel Messi", "Cristiano Ronaldo", "Zinedine Zidane", "Eric Cantona"].map((legend) => (
              <div key={legend} className="border border-brand-border bg-brand-surface px-4 py-5 text-center text-sm font-semibold">
                {legend}
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer className="bg-brand-surface border-t border-brand-border py-12">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <p className="text-brand-text font-bold mb-3">Classic FTBL</p>
            <p className="text-brand-muted">Fast worldwide shipping and one of the biggest ranges of official football shirts.</p>
          </div>
          <div>
            <p className="text-brand-text font-bold mb-3">Customer Support</p>
            <ul className="space-y-2 text-brand-muted">
              <li>FAQ & Contact</li>
              <li>Order Tracking</li>
              <li>Delivery & Returns</li>
            </ul>
          </div>
          <div>
            <p className="text-brand-text font-bold mb-3">Visit Stores</p>
            <ul className="space-y-2 text-brand-muted">
              <li>Manchester</li>
              <li>London</li>
              <li>New York</li>
            </ul>
          </div>
          <div>
            <p className="text-brand-text font-bold mb-3">Why Always Us?</p>
            <ul className="space-y-2 text-brand-muted">
              <li>Only Official Jerseys</li>
              <li>Reliable Fan Support</li>
              <li>100,000+ Products</li>
            </ul>
          </div>
        </div>
        <p className="text-center text-brand-muted text-xs mt-10">© 2006-2026 Classic FTBL</p>
      </footer>
    </div>
  );
}

export default Home;