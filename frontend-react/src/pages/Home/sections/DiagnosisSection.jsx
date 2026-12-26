import { useState } from 'react';
import { getWhatsAppUrl } from '@/services/config';

const INITIAL_FORM = {
  name: '',
  email: '',
  company: '',
  phone: '',
  website: '',
};

export default function DiagnosisSection() {
  const [form, setForm] = useState(INITIAL_FORM);

  function handleChange(e) {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const msg =
      `Hello Ajay, I would like to request my Brand Clarity Score. ` +
      `Name: ${form.name}; Email: ${form.email}; Company: ${form.company}; ` +
      `Phone: ${form.phone}; Website: ${form.website}`;
    window.location.href = getWhatsAppUrl(msg);
  }

  return (
    <section className="section dark" id="diagnosis">
      <div className="wrap split">
        <div>
          <div className="eyebrow">Free · 3 minutes · 12 questions</div>
          <h2>Clarity changes everything.</h2>
          <p>
            Discover your Brand Clarity Score out of 100, your three weakest
            areas and a one-page action plan. Scores below 60 qualify for a free
            20-minute Brand Diagnosis call.
          </p>
        </div>

        <form className="form" id="leadform" onSubmit={handleSubmit}>
          <label htmlFor="name">Your name</label>
          <input
            autoComplete="name"
            id="name"
            required
            value={form.name}
            onChange={handleChange}
          />
          <label htmlFor="email">Email</label>
          <input
            autoComplete="email"
            id="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
          />
          <label htmlFor="company">Company</label>
          <input
            autoComplete="organization"
            id="company"
            required
            value={form.company}
            onChange={handleChange}
          />
          <label htmlFor="phone">Phone number</label>
          <input
            autoComplete="tel"
            id="phone"
            required
            type="tel"
            value={form.phone}
            onChange={handleChange}
          />
          <label htmlFor="website">Website name</label>
          <input
            autoComplete="url"
            id="website"
            type="text"
            placeholder="www.example.com"
            value={form.website}
            onChange={handleChange}
          />
          <button className="btn" type="submit">
            Request my Brand Clarity Score →
          </button>
        </form>
      </div>
    </section>
  );
}
