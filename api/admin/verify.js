import { hasSupabase, isAdminAuthorized } from '../_lib/supabase.js';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!process.env.ADMIN_PASSWORD) {
    return res.status(503).json({
      error: 'ADMIN_PASSWORD is not configured in Vercel Environment Variables yet.',
    });
  }

  if (!isAdminAuthorized(req)) {
    return res.status(401).json({ error: 'Invalid admin password.' });
  }

  return res.status(200).json({
    ok: true,
    cloudConnected: hasSupabase(),
  });
}
