export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/api/progress') {
      const code = url.searchParams.get('code')
      if (!code) return new Response('Missing code', { status: 400 })
      if (request.method === 'GET') {
        const row = await env.DB.prepare('SELECT data FROM progress WHERE code = ?').bind(code).first()
        return new Response(JSON.stringify({ data: row ? JSON.parse(row.data) : null }), { headers: { 'Content-Type': 'application/json' } })
      }
      if (request.method === 'POST') {
        const body = await request.json()
        await env.DB.prepare('INSERT INTO progress (code, data, updated_at) VALUES (?, ?, ?) ON CONFLICT(code) DO UPDATE SET data=excluded.data, updated_at=excluded.updated_at').bind(code, JSON.stringify(body.data), new Date().toISOString()).run()
        return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } })
      }
    }
    return new Response('Not found', { status: 404 })
  }
}
