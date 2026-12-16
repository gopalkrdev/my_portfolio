export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, subject, message } = req.body || {};

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof subject !== 'string' ||
    typeof message !== 'string'
  ) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const trimmed = {
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
  };

  if (!trimmed.name || !trimmed.subject || !trimmed.message) {
    return res.status(400).json({ error: 'Name, subject, and message cannot be empty.' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  // Optional: forward via Formspree or Resend if configured in Vercel Env Vars
  const formspreeUrl = process.env.FORMSPREE_ENDPOINT;
  if (formspreeUrl) {
    try {
      const fwd = await fetch(formspreeUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(trimmed),
      });
      if (!fwd.ok) {
        return res.status(502).json({ error: 'Upstream email forward failed.' });
      }
    } catch {
      return res.status(502).json({ error: 'Unable to reach email service.' });
    }
  }

  return res.status(201).json({
    ok: true,
    id: `msg_${Date.now()}`,
    message: 'Message validated and received.',
  });
}
