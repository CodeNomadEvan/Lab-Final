export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  return <section className="panel"><h2>Dashboard</h2><p>Welcome, {user.name || "User"}.</p><p>Role: {user.role || "unknown"}</p><p>Use Medicines to view stock and Sales to create or review sales.</p></section>;
}
