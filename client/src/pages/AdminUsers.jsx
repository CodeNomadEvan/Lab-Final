import { useEffect, useState } from "react";
import api from "../api/axiosClient";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");
  async function load() {
    try { const { data } = await api.get("/admin/users/pending"); setUsers(data.data); }
    catch (e) { setMessage(e.response?.data?.message || "Could not load pending users"); }
  }
  useEffect(() => { load(); }, []);
  async function decide(id, action) {
    try { const { data } = await api.patch(`/admin/users/${id}/${action}`); setMessage(data.message); load(); }
    catch (e) { setMessage(e.response?.data?.message || "Action failed"); }
  }
  return <section><h2>Pending Account Approvals</h2><p>{message}</p>
    {users.length === 0 ? <p>No pending accounts.</p> : users.map(user =>
      <article className="panel" key={user._id}><b>{user.name}</b><p>{user.email}</p>
        <button onClick={() => decide(user._id, "approve")}>Approve</button>{" "}
        <button onClick={() => decide(user._id, "reject")}>Reject</button>
      </article>)}
  </section>;
}
