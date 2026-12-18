import { hasSupabase, isAdminAuthorized, supabaseFetch } from './_lib/supabase.js';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    if (!hasSupabase()) {
      return res.status(200).json({ projects: [], cloud: false });
    }
    try {
      const rows = await supabaseFetch('portfolio_projects', {
        query: 'select=*&order=created_at.desc',
      });
      const projects = (rows || []).map((r) => ({
        id: r.id,
        title: r.title,
        category: r.category,
        status: r.status,
        tagline: r.tagline,
        overview: r.overview,
        problemStatement: r.problem_statement || r.overview,
        approach: r.approach || 'Designed and implemented iteratively.',
        solution: r.solution || r.tagline,
        keyFeatures: Array.isArray(r.key_features) ? r.key_features : [],
        technicalArchitecture: r.technical_architecture || '',
        stack: Array.isArray(r.stack) ? r.stack : [],
        challengesFaced: r.challenges_faced || '',
        whatILearned: r.what_i_learned || '',
        githubUrl: r.github_url || null,
        liveUrl: r.live_url || null,
        accent: r.accent || '#3b82f6',
      }));
      return res.status(200).json({ projects, cloud: true });
    } catch {
      return res.status(200).json({ projects: [], cloud: false });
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
      error: 'Supabase cloud database is not configured (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).',
    });
  }

  if (req.method === 'POST') {
    const b = req.body || {};
    if (!b.title?.trim() || !b.tagline?.trim() || !b.category?.trim()) {
      return res.status(400).json({ error: 'Title, category, and tagline are required.' });
    }

    const row = {
      id: `proj_${Date.now()}`,
      title: b.title.trim(),
      category: b.category.trim(),
      status: (b.status || 'Live Project').trim(),
      tagline: b.tagline.trim(),
      overview: (b.overview || b.tagline).trim(),
      problem_statement: (b.problemStatement || '').trim(),
      approach: (b.approach || '').trim(),
      solution: (b.solution || '').trim(),
      key_features: Array.isArray(b.keyFeatures) ? b.keyFeatures : [],
      technical_architecture: (b.technicalArchitecture || '').trim(),
      stack: Array.isArray(b.stack)
        ? b.stack
        : String(b.stack || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
      challenges_faced: (b.challengesFaced || '').trim(),
      what_i_learned: (b.whatILearned || '').trim(),
      github_url: b.githubUrl?.trim() || null,
      live_url: b.liveUrl?.trim() || null,
      accent: b.accent || '#3b82f6',
    };

    try {
      const created = await supabaseFetch('portfolio_projects', { method: 'POST', body: row });
      return res.status(201).json({ ok: true, project: created?.[0] || row });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Failed to save project.' });
    }
  }

  if (req.method === 'DELETE') {
    const id = req.query?.id || req.body?.id;
    if (!id) return res.status(400).json({ error: 'Project id is required.' });
    try {
      await supabaseFetch('portfolio_projects', {
        method: 'DELETE',
        query: `id=eq.${encodeURIComponent(id)}`,
      });
      return res.status(200).json({ ok: true });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Failed to delete project.' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
