// Thin client for /api/admin
export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

export async function api(action, body) {
  const opts = {
    method: body === undefined ? 'GET' : 'POST',
    credentials: 'same-origin',
    headers: { 'X-Requested-With': 'menpheromones-admin' },
    cache: 'no-store',
  }
  if (body !== undefined) {
    opts.headers['Content-Type'] = 'application/json'
    opts.body = JSON.stringify(body)
  }
  let res
  try {
    res = await fetch(`/api/admin?action=${encodeURIComponent(action)}`, opts)
  } catch {
    throw new ApiError('Cannot reach the server. Check your connection.', 0)
  }
  let data = {}
  try {
    data = await res.json()
  } catch {
    throw new ApiError(`Server error (HTTP ${res.status}). Is the API deployed?`, res.status)
  }
  if (!res.ok || data.ok === false) throw new ApiError(data.error || `Request failed (HTTP ${res.status})`, res.status)
  return data
}
