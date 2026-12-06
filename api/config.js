// GET /api/config — public store settings for the storefront.
import { handler, send, getSettings, publicConfig } from './_lib/common.js'

export default handler(async (req, res) => {
  send(res, 200, publicConfig(await getSettings()))
})
