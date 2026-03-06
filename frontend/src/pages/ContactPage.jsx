import { useState } from "react";
import api from "../utils/api";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: ""
};

const ContactPage = () => {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const response = await api.post("/contact", form);
      setSuccess(response.data.message || "Message sent.");
      setForm(initialForm);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to send message.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="container section-pad">
      <div className="page-intro">
        <p className="eyebrow">Contact Us</p>
        <h1>Let&apos;s discuss your art needs</h1>
        <p>
          Submit the form for inquiries, commissions, pricing requests, or collaboration opportunities. You will receive
          an acknowledgment email after submission.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Full Name
          <input name="name" value={form.name} onChange={onChange} required />
        </label>

        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={onChange} required />
        </label>

        <label>
          Subject
          <input name="subject" value={form.subject} onChange={onChange} required />
        </label>

        <label>
          Message
          <textarea name="message" rows="6" value={form.message} onChange={onChange} required />
        </label>

        {error ? <p className="error-text">{error}</p> : null}
        {success ? <p className="success-text">{success}</p> : null}

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </section>
  );
};

export default ContactPage;
