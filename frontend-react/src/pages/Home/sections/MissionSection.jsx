import { getWhatsAppUrl, siteConfig } from '@/services/config';

export default function MissionSection() {
  return (
    <section className="section soft center" id="contact">
      <div className="wrap">
        <div className="eyebrow">The mission</div>
        <h2>Build a brand that matters.</h2>
        <p className="lead">
          Helping entrepreneurs move beyond daily quick fixes to build magnetic
          brands — profitable, scalable and valuable.
        </p>
        <div className="actions" style={{ justifyContent: 'center' }}>
          <a className="btn" href={getWhatsAppUrl()}>
            Start a conversation ↗
          </a>
          <a className="btn alt" href={`tel:+${siteConfig.whatsappNumber}`}>
            Call Ajay
          </a>
        </div>
      </div>
    </section>
  );
}
