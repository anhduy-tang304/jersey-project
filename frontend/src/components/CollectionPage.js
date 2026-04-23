import { useEffect, useState } from "react";
import { getJerseys } from "../services/jerseyService";
import JerseyCard from "./JerseyCard";

function CollectionPage({ title, category, description }) {
  const [jerseys, setJerseys] = useState([]);
  const [nameFilter, setNameFilter] = useState("");
  const [teamFilter, setTeamFilter] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setError("");
    getJerseys()
      .then((res) => {
        // Category matching is case-insensitive and defaults missing category to empty.
        const filtered = res.data.filter(
          (item) => String(item.category || "").toLowerCase() === category
        );
        setJerseys(filtered);
      })
      .catch(() => {
        setError("Could not load products for this collection.");
      })
      .finally(() => setLoading(false));
  }, [category]);

  const teams = [...new Set(jerseys.map((item) => item.team).filter(Boolean))];
  const filteredJerseys = jerseys.filter((item) => {
    const nameMatch = item.name
      ?.toLowerCase()
      .includes(nameFilter.toLowerCase().trim());
    const teamMatch = teamFilter === "all" || item.team === teamFilter;
    const price = Number(item.price);
    const minMatch = minPrice === "" || price >= Number(minPrice);
    const maxMatch = maxPrice === "" || price <= Number(maxPrice);
    return nameMatch && teamMatch && minMatch && maxMatch;
  });

  const clearFilters = () => {
    setNameFilter("");
    setTeamFilter("all");
    setMinPrice("");
    setMaxPrice("");
  };

  return (
    <div className="bg-brand-bg min-h-screen text-brand-text">
      <section className="max-w-7xl mx-auto px-6 py-12">
        <p className="text-[11px] uppercase tracking-[0.18em] text-brand-primary font-semibold mb-3">
          Collection
        </p>
        <h1 className="text-4xl md:text-5xl font-black mb-3">{title}</h1>
        <p className="text-brand-muted max-w-2xl mb-10">{description}</p>

        {loading ? (
          <div className="border border-brand-border bg-brand-surface p-8">
            <p className="font-semibold mb-1">Loading collection...</p>
          </div>
        ) : error ? (
          <div className="border border-rose-300 bg-rose-50 p-8">
            <p className="font-semibold text-rose-700 mb-1">Error</p>
            <p className="text-sm text-rose-700">{error}</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[260px,1fr] gap-6 items-start">
            <aside className="border border-brand-border bg-brand-surface p-4 lg:sticky lg:top-36">
              <p className="text-xs uppercase tracking-wide font-bold mb-4">Filter By</p>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wide text-brand-muted mb-2">
                    Name
                  </label>
                  <input
                    value={nameFilter}
                    onChange={(e) => setNameFilter(e.target.value)}
                    placeholder="Search jersey name"
                    className="w-full border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wide text-brand-muted mb-2">
                    Team
                  </label>
                  <select
                    value={teamFilter}
                    onChange={(e) => setTeamFilter(e.target.value)}
                    className="w-full border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                  >
                    <option value="all">All Teams</option>
                    {teams.map((team) => (
                      <option key={team} value={team}>
                        {team}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wide text-brand-muted mb-2">
                    Price Range
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      placeholder="Min"
                      className="border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                    />
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      placeholder="Max"
                      className="border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={clearFilters}
                className="mt-5 w-full bg-brand-text text-white px-3 py-2 text-xs uppercase tracking-wide font-semibold"
              >
                Clear Filters
              </button>
            </aside>

            <div>
              <div className="flex justify-between items-center mb-4">
                <p className="text-sm text-brand-muted">
                  Showing {filteredJerseys.length} of {jerseys.length} products
                </p>
              </div>

              {filteredJerseys.length === 0 ? (
                <div className="border border-brand-border bg-brand-surface p-8">
                  <p className="font-semibold mb-1">No matching products found.</p>
                  <p className="text-sm text-brand-muted">
                    Try adjusting your name, team, or price filters.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredJerseys.map((jersey) => (
                    <JerseyCard key={jersey._id} jersey={jersey} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default CollectionPage;
