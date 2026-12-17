// GET /api/img?id=... — serves a picture uploaded in the admin panel.
// Each upload gets a new id, so responses can be cached forever.
import { handler, send, getImage, IMAGE_ID_RE } from './_lib/common.js'

export default handler(async (req, res) => {
  const id = String(req.query?.id ?? new URL(req.url, 'http://x').searchParams.get('id') ?? '')
  const img = IMAGE_ID_RE.test(id) ? await getImage(id) : null
  if (!img?.data) return send(res, 404, { ok: false, error: 'Image not found.' })
  const buf = Buffer.from(img.data, 'base64')
  res.statusCode = 200
  res.setHeader('Content-Type', img.type)
  res.setHeader('Content-Length', buf.length)
  res.setHeader('Cache-Control', 'public, max-age=31536000, s-maxage=31536000, immutable')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.end(buf)
})
