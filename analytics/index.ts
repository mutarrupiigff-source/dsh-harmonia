// Anonymous write-only endpoint. The private dashboard uses a separate read-only key.
const base = Deno.env.get('SUPABASE_URL')!
const secrets = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') || '{}')
const service = secrets.default || Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const site = 'https://mutarrupiigff-source.github.io'
const reportDigest = '__REPORT_DIGEST__'
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/
const sources = ['huafen', 'github', 'unfold', 'direct', 'other']

async function rpc(name: string, params: object) {
  const headers = new Headers({ apikey: service, 'Content-Type': 'application/json' })
  if (!service.startsWith('sb_secret_')) headers.set('Authorization', 'Bearer ' + service)
  return fetch(base + '/rest/v1/rpc/' + name, {
    method: 'POST', headers, body: JSON.stringify(params), signal: AbortSignal.timeout(8500),
  })
}
Deno.serve(async (req) => {
  const url = new URL(req.url)
  const report = url.pathname.endsWith('/report')
  const origin = req.headers.get('origin')
  const headers = {
    'Access-Control-Allow-Origin': report ? 'null' : site,
    'Access-Control-Allow-Headers': 'x-report-key,content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json', 'Cache-Control': 'no-store',
  }
  const reply = (code: number, data: string | null = null) => new Response(data, { status: code, headers })
  if (req.method === 'OPTIONS') return reply(204)
  if (req.method !== 'POST') return reply(405)
  try {
    if (report) {
      const key = req.headers.get('x-report-key') || ''
      if (key.length !== 43) return reply(403)
      const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key))
      if (Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2,'0')).join('') !== reportDigest)
        return reply(403)
      const span = Number(url.searchParams.get('days') || 7)
      if (![1,7,30].includes(span)) return reply(400)
      const result = await rpc('showroom_report', { span, qa: url.searchParams.get('test') === '1' })
      return result.ok ? reply(200, await result.text()) : reply(502)
    }
    if (!url.pathname.endsWith('/showroom') || origin !== site) return reply(403)
    if (req.headers.get('sec-gpc') === '1' || req.headers.get('dnt') === '1') return reply(204)
    if (!req.headers.get('content-type')?.startsWith('text/plain') ||
        Number(req.headers.get('content-length') ?? '999') > 256) return reply(400)
    const raw = await req.text()
    if (raw.length > 256) return reply(400)
    const data = JSON.parse(raw)
    const { v, u, src, flags, qa } = data
    if (Object.keys(data).length !== 5 || typeof qa !== 'boolean' ||
        typeof v !== 'string' || !uuid.test(v) || typeof u !== 'string' || !uuid.test(u) ||
        !sources.includes(src) || !Number.isInteger(flags) || flags < 1 || flags > 255 ||
        !(flags & 1) || ((flags & 4) && !(flags & 2)) ||
        ((flags & 32) && (flags & 12) !== 12) || ((flags & 64) && (flags & 20) !== 20) ||
        ((flags & 128) && src !== 'huafen')) return reply(400)
    const result = await rpc('record_showroom', { v, u, src, flags, qa })
    await result.body?.cancel()
    return reply(result.ok ? 204 : 502)
  } catch (error) {
    return reply(error instanceof SyntaxError || error instanceof TypeError ? 400 : 503)
  }
})
