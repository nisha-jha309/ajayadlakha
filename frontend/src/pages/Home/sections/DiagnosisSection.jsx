import { useState } from 'react';
import { useSiteSettings } from '@/context/SiteSettingsContext';
import { publicCmsApi } from '@/services/publicCmsApi';

const INITIAL_FORM = {
  name: '',
  email: '',
  company: '',
  phone: '',
  website: '',
};

export default function DiagnosisSection({ data }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const { getWhatsAppUrl } = useSiteSettings();

  const eyebrow = data?.eyebrow || 'Free · 3 minutes · 12 questions';
  const heading = data?.heading || 'Clarity changes everything.';
  const description =
    data?.description ||
    'Discover your Brand Clarity Score out of 100, your three weakest areas and a one-page action plan. Scores below 60 qualify for a free 20-minute Brand Diagnosis call.';
  const buttonLabel = data?.buttonLabel || 'Request my Brand Clarity Score →';
  const whatsappPrefix =
    data?.whatsappPrefix ||
    'Hello Ajay, I would like to request my Brand Clarity Score.';

  function handleChange(e) {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    // Save lead to MongoDB + trigger email notification (if SMTP env vars are set)
    await publicCmsApi.submitLead(form);
    const msg =
      `${whatsappPrefix} ` +
      `Name: ${form.name}; Email: ${form.email}; Company: ${form.company}; ` +
      `Phone: ${form.phone}; Website: ${form.website}`;
    window.location.href = getWhatsAppUrl(msg);
  }

  return (
    <section className="section dark" id="diagnosis">
      <div className="wrap split">
        <div>
          <div className="eyebrow">{eyebrow}</div>
          <h2>{heading}</h2>
          <p>{description}</p>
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
            {buttonLabel}
          </button>
        </form>
      </div>
    </section>
  );
}
