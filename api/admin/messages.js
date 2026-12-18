import { hasSupabase, isAdminAuthorized, supabaseFetch } from '../_lib/supabase.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!process.env.ADMIN_PASSWORD) {
    return res.status(503).json({ error: 'ADMIN_PASSWORD not configured.' });
  }

  if (!isAdminAuthorized(req)) {
    return res.status(401).json({ error: 'Unauthorized.' });
  }

  if (!hasSupabase()) {
    return res.status(200).json({ messages: [], cloud: false });
  }

  try {
    const rows = await supabaseFetch('contact_messages', {
      query: 'select=*&order=created_at.desc&limit=50',
    });
    return res.status(200).json({ messages: rows || [], cloud: true });
  } catch {
    return res.status(200).json({ messages: [], cloud: false });
  }
}
