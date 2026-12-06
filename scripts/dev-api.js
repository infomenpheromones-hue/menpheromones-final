// Local stand-in for Vercel's /api functions: `npm run api` (port 8787).
// Uses an in-memory store unless KV_REST_API_URL / KV_REST_API_TOKEN are set.
import http from 'node:http'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost')
    const m = url.pathname.match(/^\/api\/([a-z]+)$/)
    if (!m) {
      res.statusCode = 404
      return res.end('not found')
    }
    try {
      const mod = await import(pathToFileURL(resolve('api', `${m[1]}.js`)).href)
      req.query = Object.fromEntries(url.searchParams)
      await mod.default(req, res)
    } catch (e) {
      console.error(e)
      res.statusCode = 404
      res.end('not found')
    }
  })
  .listen(8787, () => console.log('API on http://127.0.0.1:8787'))
