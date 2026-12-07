import { Link, Navigate, Route, Routes } from "react-router-dom";
import { useState } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Medicines from "./pages/Medicines";
import Sales from "./pages/Sales";
import Receipt from "./pages/Receipt";
import AdminUsers from "./pages/AdminUsers";

function Guard({ children }) {
  return localStorage.getItem("token") ? children : <Navigate to="/login" replace />;
}
export default function App() {
  const [loggedIn, setLoggedIn] = useState(Boolean(localStorage.getItem("token")));
  function logout() { localStorage.removeItem("token"); localStorage.removeItem("user"); setLoggedIn(false); }
  return <div className="app">
    <header><h2>Pharmacy Inventory & Sales</h2><nav><Link to="/">Dashboard</Link><Link to="/medicines">Medicines</Link><Link to="/sales">Sales</Link>{JSON.parse(localStorage.getItem("user") || "{}").role === "admin" && <Link to="/admin/users">Approvals</Link>}{loggedIn ? <button onClick={logout}>Logout</button> : <><Link to="/login">Login</Link><Link to="/signup">Signup</Link></>}</nav></header>
    <main><Routes>
      <Route path="/login" element={<Login onLogin={() => setLoggedIn(true)} />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/" element={<Guard><Dashboard /></Guard>} />
      <Route path="/medicines" element={<Guard><Medicines /></Guard>} />
      <Route path="/sales" element={<Guard><Sales /></Guard>} />
      <Route path="/receipt/:id" element={<Guard><Receipt /></Guard>} />
      <Route path="/admin/users" element={<Guard><AdminUsers /></Guard>} />
    </Routes></main>
  </div>;
}
