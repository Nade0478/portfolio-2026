// src/pages/Contact.tsx
import { useState } from "react";
import axios from "axios";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8000/api/contact", form);
      setSuccess(true);
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      alert("Erreur lors de l’envoi du message.");
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: "700px" }}>
      <h1 className="text-center mb-4">Contact</h1>

      {success && (
        <div className="alert alert-success">
          Votre message a bien été envoyé !
        </div>
      )}

      <form onSubmit={handleSubmit} className="shadow p-4 rounded bg-light">

        <div className="mb-3">
          <label className="form-label">Nom</label>
          <input
            type="text"
            className="form-control"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Adresse email</label>
          <input
            type="email"
            className="form-control"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Message</label>
          <textarea
            className="form-control"
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
          ></textarea>
        </div>

        <button className="btn btn-primary w-100" type="submit">
          Envoyer
        </button>
      </form>
    </div>
  );
}
