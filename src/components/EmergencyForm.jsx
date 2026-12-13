import React, { useState, useEffect } from "react";
import { apiUrl } from "../api.js";

function EmergencyForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [relationship, setRelationship] = useState("");
  const [whatsappOptIn, setWhatsappOptIn] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const res = await fetch(apiUrl("/api/contacts"));
      const data = await res.json();
      if (data.success) setContacts(data.contacts);
    } catch (err) {
      console.error("Failed to load contacts:", err);
    }
  };

  const saveContact = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const res = await fetch(apiUrl("/api/add-contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, relationship, whatsappOptIn }),
      });

      const data = await res.json();

      if (data.success) {
        setMessage({ text: "✅ Contact saved successfully!", type: "success" });
        setName(""); setPhone(""); setEmail(""); setRelationship(""); setWhatsappOptIn(false);
        fetchContacts();
      } else {
        setMessage({ text: "❌ " + data.message, type: "error" });
      }
    } catch (err) {
      setMessage({ text: "❌ Network error. Is the backend running?", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const deleteContact = async (id) => {
    try {
      const res = await fetch(apiUrl(`/api/contacts/${id}`), { method: "DELETE" });
      const data = await res.json();
      if (data.success) setContacts(contacts.filter((c) => c._id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const updateWhatsAppOptIn = async (id, optedIn) => {
    try {
      const res = await fetch(apiUrl(`/api/contacts/${id}/whatsapp-opt-in`), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ whatsappOptIn: optedIn }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setMessage({ text: `❌ ${data.message || "Could not update WhatsApp consent."}`, type: "error" });
        return;
      }
      setContacts((currentContacts) => currentContacts.map((contact) => (
        contact._id === id ? { ...contact, whatsappOptIn: optedIn } : contact
      )));
    } catch (err) {
      setMessage({ text: "❌ Network error. Is the backend running?", type: "error" });
    }
  };

  return (
    <div className="card">
      <div className="feature-icon large-icon">
        <i className="fa-solid fa-user-shield"></i>
      </div>
      <h3>Emergency Contacts</h3>

      <form onSubmit={saveContact}>
        <input type="text" placeholder="Contact Name *" value={name}
          onChange={(e) => setName(e.target.value)} required
          style={{ marginBottom: "8px", width: "100%", padding: "8px", boxSizing: "border-box" }} />
        <input type="tel" placeholder="Phone * (e.g. +919876543210)" value={phone}
          onChange={(e) => setPhone(e.target.value)} required
          style={{ marginBottom: "8px", width: "100%", padding: "8px", boxSizing: "border-box" }} />
        <input type="email" placeholder="Email Address (optional)" value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ marginBottom: "8px", width: "100%", padding: "8px", boxSizing: "border-box" }} />
        <input type="text" placeholder="Relationship (e.g. Parent, Friend)" value={relationship}
          onChange={(e) => setRelationship(e.target.value)}
          style={{ marginBottom: "12px", width: "100%", padding: "8px", boxSizing: "border-box" }} />
        <label style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px", textAlign: "left" }}>
          <input
            type="checkbox"
            checked={whatsappOptIn}
            onChange={(e) => setWhatsappOptIn(e.target.checked)}
            style={{ width: "auto", margin: 0, padding: 0 }}
          />
          <span>Contact agreed to receive emergency WhatsApp alerts</span>
        </label>
        <button className="primary-btn" type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Contact"}
        </button>
      </form>

      {message.text && (
        <p style={{ color: message.type === "success" ? "green" : "red", marginTop: "10px" }}>
          {message.text}
        </p>
      )}

      {contacts.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h4>Saved Contacts ({contacts.length})</h4>
          {contacts.map((c) => (
            <div key={c._id} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              background: "#f9f9f9", padding: "8px 12px", borderRadius: "6px",
              marginBottom: "8px", border: "1px solid #ddd", color: "#1f2937",
            }}>
              <div>
                <strong>{c.name}</strong><br />
                <small>📞 {c.phone}</small>
                <br />
                <label style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#475569" }}>
                  <input
                    type="checkbox"
                    checked={c.whatsappOptIn === true}
                    onChange={(e) => updateWhatsAppOptIn(c._id, e.target.checked)}
                    style={{ width: "auto", margin: 0, padding: 0 }}
                  />
                  <small>Agreed to WhatsApp SOS alerts</small>
                </label>
                {c.email && <><br /><small>📧 {c.email}</small></>}
                {c.relationship && <><br /><small style={{ color: "#475569" }}>👤 {c.relationship}</small></>}
              </div>
              <button onClick={() => deleteContact(c._id)}
                style={{ background: "#e74c3c", color: "white", border: "none",
                  borderRadius: "4px", padding: "4px 10px", cursor: "pointer", fontSize: "12px" }}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EmergencyForm;
