const nodemailer = require('nodemailer');
const { logSentMail } = require('./mailLogger');

function createTransport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

async function sendAlertMail({ recipients, subject, text, html }) {
  const transport = createTransport();

  const result = await transport.sendMail({
    from: process.env.MAIL_FROM,
    to: recipients.join(','),
    subject,
    text,
    html,
  });

  logSentMail({ recipients, content: text || html || subject });

  return result;
}

module.exports = { sendAlertMail };
