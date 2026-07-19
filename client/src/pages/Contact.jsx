import { useState } from "react";
import { FiMail, FiPhone, FiMapPin, FiCheckCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsAppLink } from "../utils/whatsapp.js";
import Breadcrumb from "../components/Breadcrumb.jsx";
import api from "../services/api.js";

const initialState = { name: "", email: "", phone: "", subject: "General Inquiry", message: "" };

const Contact = () => {
  const [form, setForm] = useState(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await api.post("/contact", form);
      setSubmitted(true);
      setForm(initialState);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-px mx-auto max-w-7xl py-8">
      <Breadcrumb items={[{ label: "Contact Us" }]} />
      <h1 className="mt-5 text-2xl md:text-3xl font-display font-bold text-mold mb-8">Contact Us</h1>

      <div className="grid lg:grid-cols-[280px_1fr] gap-8">
        <div className="flex flex-col gap-3">
          <a href="mailto:tanveerrabi1122@gmail.com" className="flex items-start gap-3 p-4 border border-mold/10 rounded-organic-sm bg-plaster-deep/30 hover:border-bronze/30 transition-colors">
            <FiMail className="text-bronze-dark shrink-0 mt-0.5" size={16} />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-clay-muted mb-0.5">Email</p>
              <p className="text-sm text-mold break-all">tanveerrabi1122@gmail.com</p>
            </div>
          </a>
          <a href="tel:03267498636" className="flex items-start gap-3 p-4 border border-mold/10 rounded-organic-sm bg-plaster-deep/30 hover:border-bronze/30 transition-colors">
            <FiPhone className="text-bronze-dark shrink-0 mt-0.5" size={16} />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-clay-muted mb-0.5">Phone</p>
              <p className="text-sm text-mold">0326 7498636</p>
            </div>
          </a>
          <a href={buildWhatsAppLink("Hi! I'd like to ask about a piece from Plaster Art by Rabi.")} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 p-4 border border-[#25D366]/30 rounded-organic-sm bg-[#25D366]/5 hover:bg-[#25D366]/10 transition-colors">
            <FaWhatsapp className="text-[#25D366] shrink-0 mt-0.5" size={16} />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-clay-muted mb-0.5">WhatsApp</p>
              <p className="text-sm text-mold">Chat with us</p>
            </div>
          </a>
          <div className="flex items-start gap-3 p-4 border border-mold/10 rounded-organic-sm bg-plaster-deep/30">
            <FiMapPin className="text-bronze-dark shrink-0 mt-0.5" size={16} />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-clay-muted mb-0.5">Location</p>
              <p className="text-sm text-mold">Pakistan · ships nationwide</p>
            </div>
          </div>
        </div>

        <div className="card-relief p-7">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-12">
              <FiCheckCircle className="text-sage text-4xl" />
              <h3 className="font-display font-bold text-xl text-mold">Message received!</h3>
              <p className="text-clay-text/75 max-w-sm text-sm">Thank you for reaching out — we read every message and reply within a day or two.</p>
              <button onClick={() => setSubmitted(false)} className="btn-outline btn-sm mt-2">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <h3 className="font-display font-bold text-lg text-mold mb-1">Send us a message</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="field-label">Full name</label>
                  <input name="name" required value={form.name} onChange={handleChange} className="field-input" placeholder="Your name" />
                </div>
                <div>
                  <label className="field-label">Email</label>
                  <input type="email" name="email" required value={form.email} onChange={handleChange} className="field-input" placeholder="you@example.com" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="field-label">Phone (optional)</label>
                  <input name="phone" value={form.phone} onChange={handleChange} className="field-input" placeholder="03xx xxxxxxx" />
                </div>
                <div>
                  <label className="field-label">Subject</label>
                  <select name="subject" value={form.subject} onChange={handleChange} className="field-input">
                    <option>General Inquiry</option>
                    <option>Custom Order</option>
                    <option>Order Support</option>
                    <option>Wholesale</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="field-label">Message</label>
                <textarea name="message" required rows="5" value={form.message} onChange={handleChange} className="field-textarea" placeholder="Tell us what you're looking for..." />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button type="submit" disabled={submitting} className="btn-primary self-start">
                {submitting ? "Sending..." : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
