import { createFreebuffAuth, isSameOriginRequest } from '@freebuff/auth'

export default {
  async fetch(request, env) {
    const auth = createFreebuffAuth({
      clientId: env.FREEBUFF_CLIENT_ID,
      issuer: env.FREEBUFF_ISSUER,
      baseUrl: env.APP_ORIGIN,
    })

    const handler = async (request, env) => {
      const url = new URL(request.url)

      await env.DB.prepare(`CREATE TABLE IF NOT EXISTS progress (user_id TEXT PRIMARY KEY, data TEXT NOT NULL, updated_at TEXT NOT NULL)`).run()

      if (url.pathname === '/api/progress') {
        const user = await auth.getUser(request)
        if (!user) {
          return new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } })
        }
        if (request.method === 'GET') {
          const row = await env.DB.prepare('SELECT data, updated_at FROM progress WHERE user_id = ?').bind(user.sub).first()
          if (!row) return new Response(JSON.stringify({ data: null }), { headers: { 'Content-Type': 'application/json' } })
          return new Response(JSON.stringify({ data: JSON.parse(row.data), updated_at: row.updated_at }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'private, no-store' } })
        }
        if (request.method === 'POST') {
          if (!isSameOriginRequest(request, env.APP_ORIGIN)) {
            return new Response(JSON.stringify({ error: 'forbidden' }), { status: 403, headers: { 'Content-Type': 'application/json' } })
          }
          let body
          try { body = await request.json() } catch {
            return new Response(JSON.stringify({ error: 'invalid json' }), { status: 400, headers: { 'Content-Type': 'application/json' } })
          }
          const now = new Date().toISOString()
          await env.DB.prepare('INSERT INTO progress (user_id, data, updated_at) VALUES (?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET data=excluded.data, updated_at=excluded.updated_at').bind(user.sub, JSON.stringify(body.data ?? body), now).run()
          return new Response(JSON.stringify({ ok: true, updated_at: now }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'private, no-store' } })
        }
        return new Response('Method not allowed', { status: 405 })
      }

      return env.ASSETS.fetch(request)
    }

    return auth.wrap(handler)(request, env)
  },
}
