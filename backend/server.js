const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

// fake database (we will replace with MongoDB later)
let jerseys = [
  {
  _id: 1,
  name: "Messi PSG",
  team: "PSG",
  price: 120,
  image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
},
  { _id: 2, name: "Ronaldo Al Nassr", team: "Al Nassr", price: 100 }
];


// ======================
// READ ALL
// ======================
app.get("/api/jerseys", (req, res) => {
  res.json(jerseys);
});


// ======================
// CREATE
// ======================
app.post("/api/jerseys", (req, res) => {
  const newJersey = {
    _id: Date.now(),
    ...req.body
  };

  jerseys.push(newJersey);
  res.json(newJersey);
});


// ======================
// UPDATE
// ======================
app.put("/api/jerseys/:id", (req, res) => {
  const id = String(req.params.id);
  let updated = false;

  jerseys = jerseys.map((j) => {
    if (String(j._id) === id) {
      updated = true;
      return { ...j, ...req.body };
    }
    return j;
  });

  if (!updated) {
    return res.status(404).json({ message: "Jersey not found" });
  }

  res.json({ message: "Updated successfully" });
});


// ======================
// DELETE
// ======================
app.delete("/api/jerseys/:id", (req, res) => {
  const id = String(req.params.id);
  const beforeCount = jerseys.length;

  jerseys = jerseys.filter((j) => String(j._id) !== id);

  if (jerseys.length === beforeCount) {
    return res.status(404).json({ message: "Jersey not found" });
  }

  res.json({ message: "Deleted successfully" });
});


// START SERVER
app.listen(5050, () => {
  console.log("Server running on port 5050");
});