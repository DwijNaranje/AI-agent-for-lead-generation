import { useState } from "react";

export default function LeadsPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    industry: "Real Estate",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setMessage("Lead added successfully!");
      setForm({ name: "", email: "", phone: "", industry: "Real Estate" });
    } else {
      const err = await res.json();
      setMessage(`Error: ${err.error}`);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Add Lead</h1>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        /><br />
        <input
          name="email"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        /><br />
        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
        /><br />
        <select name="industry" value={form.industry} onChange={handleChange}>
          <option value="Real Estate">Real Estate</option>
          <option value="Tech">Tech</option>
        </select><br />
        <button type="submit">Add Lead</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
