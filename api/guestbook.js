import { hasSupabase, isAdminAuthorized, supabaseFetch } from './_lib/supabase.js';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    if (!hasSupabase()) {
      return res.status(200).json({ entries: [], cloud: false });
    }
    try {
      const rows = await supabaseFetch('community_guestbook', {
        query: 'select=*&order=created_at.desc&limit=50',
      });
      const entries = (rows || []).map((r) => ({
        id: r.id,
        name: r.name,
        roleOrCompany: r.role_or_company,
        intent: r.intent,
        message: r.message,
        createdAt: r.created_at,
      }));
      return res.status(200).json({ entries, cloud: true });
    } catch {
      return res.status(200).json({ entries: [], cloud: false });
    }
  }

  if (req.method === 'POST') {
    const { name, roleOrCompany, intent, message } = req.body || {};
    if (
      typeof name !== 'string' ||
      typeof roleOrCompany !== 'string' ||
      typeof message !== 'string'
    ) {
      return res.status(400).json({ error: 'Name, role/company, and message are required.' });
    }

    const clean = {
      id: `gb_${Date.now()}`,
      name: name.trim(),
      role_or_company: roleOrCompany.trim(),
      intent: typeof intent === 'string' && intent.trim() ? intent.trim() : 'Feedback',
      message: message.trim(),
    };

    if (clean.name.length < 2 || clean.role_or_company.length < 2 || clean.message.length < 4) {
      return res.status(400).json({ error: 'Please enter valid details (at least 4 chars message).' });
    }

    if (!hasSupabase()) {
      return res.status(201).json({
        ok: true,
        cloud: false,
        entry: {
          id: clean.id,
          name: clean.name,
          roleOrCompany: clean.role_or_company,
          intent: clean.intent,
          message: clean.message,
          createdAt: new Date().toISOString(),
        },
      });
    }

    try {
      const created = await supabaseFetch('community_guestbook', { method: 'POST', body: clean });
      const row = created?.[0] || clean;
      return res.status(201).json({
        ok: true,
        cloud: true,
        entry: {
          id: row.id,
          name: row.name,
          roleOrCompany: row.role_or_company,
          intent: row.intent,
          message: row.message,
          createdAt: row.created_at || new Date().toISOString(),
        },
      });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Failed to save entry.' });
    }
  }

  if (req.method === 'DELETE') {
    if (!isAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Unauthorized.' });
    }
    if (!hasSupabase()) return res.status(503).json({ error: 'Supabase not configured.' });
    const id = req.query?.id || req.body?.id;
    if (!id) return res.status(400).json({ error: 'Entry id required.' });
    await supabaseFetch('community_guestbook', {
      method: 'DELETE',
      query: `id=eq.${encodeURIComponent(id)}`,
    });
    return res.status(200).json({ ok: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
