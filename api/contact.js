import { hasSupabase, supabaseFetch } from './_lib/supabase.js';

const TARGET_EMAIL = 'gopalkumar977156@gmail.com';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, phone = '', subject, message } = req.body || {};

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof phone !== 'string' ||
    typeof subject !== 'string' ||
    typeof message !== 'string'
  ) {
    return res.status(400).json({ error: 'Invalid form payload.' });
  }

  const trimmed = {
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    subject: subject.trim(),
    message: message.trim(),
  };

  if (trimmed.name.length < 2) {
    return res.status(400).json({ error: 'Please enter a valid full name.' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  if (trimmed.phone) {
    const digits = trimmed.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      return res.status(400).json({ error: 'Please enter a valid 10–15 digit phone number.' });
    }
  }

  if (!trimmed.subject || !trimmed.message) {
    return res.status(400).json({ error: 'Subject and message cannot be empty.' });
  }

  // Persist to Supabase if configured
  if (hasSupabase()) {
    try {
      await supabaseFetch('contact_messages', {
        method: 'POST',
        body: {
          id: `msg_${Date.now()}`,
          name: trimmed.name,
          email: trimmed.email,
          phone: trimmed.phone || null,
          subject: trimmed.subject,
          message: trimmed.message,
        },
      });
    } catch {
      // Non-blocking: continue to email delivery
    }
  }

  // 1. Web3Forms API
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY;
  if (web3Key) {
    try {
      const w = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'User-Agent': 'GopalKumarPortfolio/1.0',
        },
        body: JSON.stringify({
          access_key: web3Key,
          from_name: 'Gopal Kumar Portfolio',
          name: trimmed.name,
          email: trimmed.email,
          phone: trimmed.phone || 'Not provided',
          subject: `[Portfolio] ${trimmed.subject}`,
          message: `Name: ${trimmed.name}\nEmail: ${trimmed.email}\nPhone: ${trimmed.phone || 'Not provided'}\n\n${trimmed.message}`,
        }),
      });
      const wData = await w.json().catch(() => ({}));
      if (w.ok && wData?.success) {
        return res.status(201).json({
          ok: true,
          delivered: true,
          provider: 'web3forms',
          message: 'Your message has been delivered to Gopal Kumar’s email.',
        });
      }
      return res.status(502).json({
        error: wData?.message || 'Web3Forms rejected the request. Please verify WEB3FORMS_ACCESS_KEY.',
      });
    } catch {
      return res.status(502).json({ error: 'Failed to reach Web3Forms service.' });
    }
  }

  // 2. Resend API
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
          to: [TARGET_EMAIL],
          reply_to: trimmed.email,
          subject: `[Portfolio] ${trimmed.subject}`,
          text: `Name: ${trimmed.name}\nEmail: ${trimmed.email}\nPhone: ${trimmed.phone || 'Not provided'}\n\nMessage:\n${trimmed.message}`,
        }),
      });
      if (r.ok) {
        return res.status(201).json({
          ok: true,
          delivered: true,
          provider: 'resend',
          message: 'Your message has been delivered to Gopal Kumar’s email.',
        });
      }
    } catch {
      return res.status(502).json({ error: 'Failed to deliver via Resend.' });
    }
  }

  // 3. Formspree Endpoint
  const formspreeUrl = process.env.FORMSPREE_ENDPOINT;
  if (formspreeUrl) {
    try {
      const f = await fetch(formspreeUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(trimmed),
      });
      if (f.ok) {
        return res.status(201).json({
          ok: true,
          delivered: true,
          provider: 'formspree',
          message: 'Your message has been delivered to Gopal Kumar’s email.',
        });
      }
    } catch {
      return res.status(502).json({ error: 'Failed to deliver via Formspree.' });
    }
  }

  return res.status(200).json({
    ok: true,
    delivered: false,
    reason: 'email_service_not_configured',
    message: 'Validated. Email provider not configured on server; opening direct email fallback.',
  });
}
