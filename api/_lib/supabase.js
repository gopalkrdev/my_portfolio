export function hasSupabase() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export function isAdminAuthorized(req) {
  const configured = process.env.ADMIN_PASSWORD;
  if (!configured) return false;
  const provided = req.headers['x-admin-password'] || req.body?.password;
  return typeof provided === 'string' && provided === configured;
}

export async function supabaseFetch(table, { method = 'GET', query = '', body = null } = {}) {
  const baseUrl = process.env.SUPABASE_URL?.replace(/\/+$/, '');
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!baseUrl || !key) {
    throw new Error('Supabase is not configured.');
  }

  const url = `${baseUrl}/rest/v1/${table}${query ? `?${query}` : ''}`;
  const headers = {
    apikey: key,
    Authorization: `Bearer ${key}`,
    'Content-Type': 'application/json',
    Prefer: method === 'POST' ? 'return=representation' : 'return=minimal',
  };

  const res = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => 'Supabase request failed');
    throw new Error(errText);
  }

  if (res.status === 204 || method === 'DELETE') return null;
  return res.json();
}
