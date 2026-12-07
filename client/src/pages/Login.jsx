import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axiosClient";
export default function Login({ onLogin }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  async function submit(e) {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/login", form);
      localStorage.setItem("token", data.data.token);
      localStorage.setItem("user", JSON.stringify(data.data.user));
      onLogin(); navigate("/");
    } catch (err) { setMessage(err.response?.data?.message || "Login failed"); }
  }
  return <section className="panel"><h2>Login</h2><form onSubmit={submit}>
    <input type="email" placeholder="Email" required value={form.email} onChange={e => setForm({...form,email:e.target.value})}/>
    <input type="password" placeholder="Password" required value={form.password} onChange={e => setForm({...form,password:e.target.value})}/>
    <button>Login</button></form><p>{message}</p><Link to="/signup">Create account</Link></section>;
}
