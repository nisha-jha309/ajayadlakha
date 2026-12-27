import nodemailer from 'nodemailer';

/**
 * Sends a Brand Clarity Score diagnosis lead email if SMTP env vars are configured.
 * Silently returns false when SMTP is not yet set up so lead saving still succeeds.
 */
export async function sendLeadNotification(lead) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, LEAD_NOTIFY_EMAIL } =
    process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !LEAD_NOTIFY_EMAIL) {
    return false;
  }

  const port = Number(SMTP_PORT || 587);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  const text = [
    'New Brand Clarity Score Diagnosis Request',
    '-----------------------------------------',
    `Name:    ${lead.name}`,
    `Email:   ${lead.email}`,
    `Company: ${lead.company}`,
    `Phone:   ${lead.phone}`,
    `Website: ${lead.website || '—'}`,
    `Date:    ${new Date(lead.createdAt || Date.now()).toLocaleString()}`,
  ].join('\n');

  await transporter.sendMail({
    from: SMTP_FROM || SMTP_USER,
    to: LEAD_NOTIFY_EMAIL,
    replyTo: lead.email,
    subject: `Brand Clarity Score Request — ${lead.name} (${lead.company})`,
    text,
  });

  return true;
}
