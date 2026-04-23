import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import Product from "./pages/Product";
import Collection from "./pages/Collection";
import Cart from "./pages/Cart";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection/:slug" element={<Collection />} />
        <Route path="/cart" element={<Cart />} />
        {/* Backward-compatible URLs from earlier implementation. */}
        <Route path="/classic" element={<Navigate to="/collection/classic" replace />} />
        <Route path="/current-season" element={<Navigate to="/collection/current-season" replace />} />
        <Route path="/clearance" element={<Navigate to="/collection/clearance" replace />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;