import { useEffect, useState } from "react";
import {
  getJerseys,
  createJersey,
  updateJersey,
  deleteJersey
} from "../services/jerseyService";
import { COLLECTION_OPTIONS } from "../config/collections";

function Admin() {
  const [jerseys, setJerseys] = useState([]);
  const [form, setForm] = useState({
    name: "",
    team: "",
    price: "",
    image: "",
    category: "classic"
  });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [teamFilter, setTeamFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [previewBroken, setPreviewBroken] = useState(false);
  const [brokenImages, setBrokenImages] = useState({});

  const loadData = () => {
    getJerseys().then((res) => {
      setJerseys(res.data);
      setBrokenImages({});
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setError("");
    setForm({ ...form, [e.target.name]: e.target.value });
    if (e.target.name === "image") {
      setPreviewBroken(false);
    }
  };

  const resetForm = () => {
    setForm({ name: "", team: "", price: "", image: "", category: "classic" });
    setEditingId(null);
    setPreviewBroken(false);
  };

  const isValidImageInput = (value) => {
    if (!value) return true;
    if (value.startsWith("data:image/")) return true;
    try {
      const parsed = new URL(value);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
      return false;
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file.");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setError("");
      setPreviewBroken(false);
      setForm((prev) => ({ ...prev, image: String(reader.result || "") }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.team.trim() || !form.price) {
      setError("Name, team, and price are required.");
      return;
    }
    if (!isValidImageInput(form.image.trim())) {
      setError("Image must be a valid URL or uploaded image.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const payload = {
        name: form.name.trim(),
        team: form.team.trim(),
        price: Number(form.price),
        image: form.image.trim(),
        category: form.category
      };

      if (editingId) {
        await updateJersey(editingId, payload);
      } else {
        await createJersey(payload);
      }

      resetForm();
      loadData();
    } catch (saveError) {
      const serverMessage = saveError?.response?.data?.message;
      if (saveError?.response?.status === 413) {
        setError("Uploaded image is too large. Try a smaller image file.");
      } else if (serverMessage) {
        setError(serverMessage);
      } else {
        setError("Could not save product. Try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (jersey) => {
    setForm({
      name: jersey.name || "",
      team: jersey.team || "",
      price: jersey.price || "",
      image: jersey.image || "",
      category: jersey.category || "classic"
    });
    setEditingId(jersey._id);
    setPreviewBroken(false);
  };

  const handleDelete = async (id) => {
    setError("");
    try {
      await deleteJersey(id);
      if (String(editingId) === String(id)) {
        resetForm();
      }
      loadData();
    } catch (deleteError) {
      const serverMessage = deleteError?.response?.data?.message;
      setError(serverMessage || "Could not delete product. Try again.");
    }
  };

  const teams = [...new Set(jerseys.map((j) => j.team).filter(Boolean))];
  const filteredJerseys = jerseys.filter((j) => {
    const matchesSearch = `${j.name} ${j.team}`
      .toLowerCase()
      .includes(search.toLowerCase().trim());
    const matchesTeam = teamFilter === "all" || j.team === teamFilter;
    const matchesCategory = categoryFilter === "all" || (j.category || "classic") === categoryFilter;
    return matchesSearch && matchesTeam && matchesCategory;
  });

  return (
    <div className="p-6 bg-brand-bg min-h-screen text-brand-text">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-black mb-2">Collection Gallery Admin</h1>
        <p className="text-brand-muted mb-8">Add, edit, and delete products from your storefront collection.</p>

        <div className="grid lg:grid-cols-[360px,1fr] gap-8 items-start">
          <form onSubmit={handleSubmit} className="bg-brand-surface border border-brand-border p-5 space-y-3">
            <h2 className="text-lg font-bold">{editingId ? "Edit Product" : "Add Product"}</h2>

            <input
              name="name"
              placeholder="Jersey Name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-brand-border bg-brand-bg"
            />
            <input
              name="team"
              placeholder="Team"
              value={form.team}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-brand-border bg-brand-bg"
            />
            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-brand-border bg-brand-bg"
            />
            <input
              name="image"
              placeholder="Image URL"
              value={form.image}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-brand-border bg-brand-bg"
            />
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-brand-border bg-brand-bg"
            >
              {COLLECTION_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="w-full text-sm"
            />

            <div className="border border-brand-border bg-brand-bg p-3">
              <p className="text-xs uppercase tracking-wide text-brand-muted mb-2">Image Preview</p>
              <img
                src={
                  !previewBroken && form.image
                    ? form.image
                    : "https://via.placeholder.com/600x600?text=No+Image"
                }
                alt="Preview"
                onError={() => setPreviewBroken(true)}
                className="w-full h-44 object-cover"
              />
            </div>

            {error ? <p className="text-sm text-rose-600">{error}</p> : null}

            <div className="flex gap-2">
              <button
                disabled={loading}
                className="bg-brand-primary text-white px-4 py-2 text-xs uppercase tracking-wide font-bold disabled:opacity-60"
              >
                {loading ? "Saving..." : editingId ? "Update Product" : "Add Product"}
              </button>
              {editingId ? (
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-brand-text text-white px-4 py-2 text-xs uppercase tracking-wide font-bold"
                >
                  Cancel
                </button>
              ) : null}
            </div>
          </form>

          <section>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-4">
              <h2 className="text-xl font-black">Collection Gallery ({filteredJerseys.length})</h2>
              <div className="flex gap-2">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name/team"
                  className="px-3 py-2 border border-brand-border bg-brand-surface text-sm"
                />
                <select
                  value={teamFilter}
                  onChange={(e) => setTeamFilter(e.target.value)}
                  className="px-3 py-2 border border-brand-border bg-brand-surface text-sm"
                >
                  <option value="all">All Teams</option>
                  {teams.map((team) => (
                    <option key={team} value={team}>
                      {team}
                    </option>
                  ))}
                </select>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="px-3 py-2 border border-brand-border bg-brand-surface text-sm"
                >
                  <option value="all">All Collections</option>
                  {COLLECTION_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredJerseys.map((j) => (
                <article key={j._id} className="bg-brand-surface border border-brand-border overflow-hidden shadow-card">
                  <img
                    src={
                      !brokenImages[j._id] && j.image
                        ? j.image
                        : "https://via.placeholder.com/600x600?text=No+Image"
                    }
                    alt={j.name}
                    onError={() => {
                      setBrokenImages((prev) => ({ ...prev, [j._id]: true }));
                    }}
                    className="w-full h-52 object-cover"
                  />
                  <div className="p-4">
                    <p className="text-[11px] uppercase tracking-wide text-brand-muted mb-1">{j.team}</p>
                    <h3 className="font-bold text-lg leading-tight">{j.name}</h3>
                    <p className="text-brand-primary text-xl font-extrabold mt-2">${j.price}</p>
                    <p className="text-[11px] uppercase tracking-wide text-brand-muted mt-2">
                      {(j.category || "classic").replace("-", " ")}
                    </p>

                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => handleEdit(j)}
                        className="bg-brand-text text-white px-3 py-2 text-xs uppercase tracking-wide font-semibold"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => setDeleteTarget(j)}
                        className="bg-rose-600 text-white px-3 py-2 text-xs uppercase tracking-wide font-semibold"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>

      {deleteTarget ? (
        <div className="fixed inset-0 bg-black/45 flex items-center justify-center p-4 z-50">
          <div className="bg-brand-surface border border-brand-border p-6 max-w-sm w-full">
            <h3 className="text-lg font-bold mb-2">Delete Product?</h3>
            <p className="text-sm text-brand-muted mb-6">
              This will remove <span className="font-semibold text-brand-text">{deleteTarget.name}</span> from your collection gallery.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  handleDelete(deleteTarget._id);
                  setDeleteTarget(null);
                }}
                className="bg-rose-600 text-white px-4 py-2 text-xs uppercase tracking-wide font-bold"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setDeleteTarget(null)}
                className="bg-brand-text text-white px-4 py-2 text-xs uppercase tracking-wide font-bold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default Admin;