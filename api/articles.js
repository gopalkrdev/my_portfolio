import { hasSupabase, isAdminAuthorized, supabaseFetch } from './_lib/supabase.js';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    if (!hasSupabase()) {
      return res.status(200).json({ articles: [], cloud: false });
    }
    try {
      const rows = await supabaseFetch('portfolio_articles', {
        query: 'select=*&order=published_at.desc',
      });
      const articles = (rows || []).map((r) => ({
        id: r.id,
        title: r.title,
        category: r.category,
        readTime: r.read_time || '4 min read',
        summary: r.summary,
        content: r.content,
        tags: Array.isArray(r.tags) ? r.tags : [],
        publishedAt: r.published_at,
      }));
      return res.status(200).json({ articles, cloud: true });
    } catch {
      return res.status(200).json({ articles: [], cloud: false });
    }
  }

  if (!process.env.ADMIN_PASSWORD) {
    return res.status(503).json({
      error: 'ADMIN_PASSWORD is not configured in environment variables.',
    });
  }

  if (!isAdminAuthorized(req)) {
    return res.status(401).json({ error: 'Unauthorized. Invalid admin password.' });
  }

  if (!hasSupabase()) {
    return res.status(503).json({
      error: 'Supabase cloud database is not configured.',
    });
  }

  if (req.method === 'POST') {
    const b = req.body || {};
    if (!b.title?.trim() || !b.summary?.trim() || !b.content?.trim()) {
      return res.status(400).json({ error: 'Title, summary, and content are required.' });
    }

    const row = {
      id: `art_${Date.now()}`,
      title: b.title.trim(),
      category: (b.category || 'Engineering').trim(),
      read_time: (b.readTime || '4 min read').trim(),
      summary: b.summary.trim(),
      content: b.content.trim(),
      tags: Array.isArray(b.tags)
        ? b.tags
        : String(b.tags || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
    };

    try {
      const created = await supabaseFetch('portfolio_articles', { method: 'POST', body: row });
      return res.status(201).json({ ok: true, article: created?.[0] || row });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Failed to publish article.' });
    }
  }

  if (req.method === 'DELETE') {
    const id = req.query?.id || req.body?.id;
    if (!id) return res.status(400).json({ error: 'Article id is required.' });
    try {
      await supabaseFetch('portfolio_articles', {
        method: 'DELETE',
        query: `id=eq.${encodeURIComponent(id)}`,
      });
      return res.status(200).json({ ok: true });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Failed to delete article.' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
