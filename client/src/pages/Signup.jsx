import { useState } from "react";
import api from "../api/axiosClient";
export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  async function submit(e) {
    e.preventDefault();
    try { const { data } = await api.post("/auth/signup", form); setMessage(data.message); }
    catch (err) { setMessage(err.response?.data?.message || "Signup failed"); }
  }
  return <section className="panel"><h2>Pharmacist Signup</h2><form onSubmit={submit}>
    <input placeholder="Full name" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
    <input type="email" placeholder="Email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
    <input type="password" minLength="8" placeholder="Password (min 8 characters)" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
    <button>Create account</button></form><p>{message}</p></section>;
}
