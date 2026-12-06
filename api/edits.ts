import { createHash, timingSafeEqual } from 'node:crypto'
import { BlobNotFoundError, get, put } from '@vercel/blob'

export type SlideEditsMap = Record<string, Record<string, string>>

export type SlideEditsPayload = {
  version: 1
  updatedAt: string | null
  edits: SlideEditsMap
}

const BLOB_PATHNAME = 'slide-edits.json'
const MAX_PAYLOAD_BYTES = 256 * 1024
const NO_STORE_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store, max-age=0',
}

function emptyPayload(): SlideEditsPayload {
  return { version: 1, updatedAt: null, edits: {} }
}

function hasBlobStore(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim() || process.env.BLOB_STORE_ID?.trim())
}

function sha256(value: string): Buffer {
  return createHash('sha256').update(value, 'utf8').digest()
}

function isValidPin(request: Request): boolean {
  const requiredPin = process.env.EDIT_PIN?.trim()
  if (!requiredPin) return true
  const providedPin = request.headers.get('x-edit-pin')?.trim() ?? ''
  if (!providedPin) return false
  return timingSafeEqual(sha256(providedPin), sha256(requiredPin))
}

function sanitizeEditsMap(raw: unknown): SlideEditsMap | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const out: SlideEditsMap = {}
  for (const [slug, fields] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof slug !== 'string' || !slug.trim() || slug.length > 80) continue
    if (!fields || typeof fields !== 'object' || Array.isArray(fields)) return null
    const cleanFields: Record<string, string> = {}
    for (const [key, val] of Object.entries(fields as Record<string, unknown>)) {
      if (typeof key !== 'string' || (!key.startsWith('t:') && !key.startsWith('k:')) || key.length > 120) {
        continue
      }
      if (typeof val !== 'string') return null
      cleanFields[key] = val
    }
    if (Object.keys(cleanFields).length > 0) {
      out[slug] = cleanFields
    }
  }
  return out
}

export async function GET(): Promise<Response> {
  if (!hasBlobStore()) {
    return new Response(JSON.stringify(emptyPayload()), { status: 200, headers: NO_STORE_HEADERS })
  }

  try {
    const result = await get(BLOB_PATHNAME, { access: 'private', useCache: false })
    if (!result || result.statusCode !== 200 || !result.stream) {
      return new Response(JSON.stringify(emptyPayload()), { status: 200, headers: NO_STORE_HEADERS })
    }
    const rawText = await new Response(result.stream).text()
    const parsed = JSON.parse(rawText) as Partial<SlideEditsPayload>
    const cleanEdits = sanitizeEditsMap(parsed.edits) ?? {}
    const payload: SlideEditsPayload = {
      version: 1,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
      edits: cleanEdits,
    }
    return new Response(JSON.stringify(payload), { status: 200, headers: NO_STORE_HEADERS })
  } catch (err) {
    if (err instanceof BlobNotFoundError) {
      return new Response(JSON.stringify(emptyPayload()), { status: 200, headers: NO_STORE_HEADERS })
    }
    const message = err instanceof Error ? err.message : 'Failed to load slide edits'
    return new Response(JSON.stringify({ error: message }), { status: 500, headers: NO_STORE_HEADERS })
  }
}

export async function POST(request: Request): Promise<Response> {
  try {
    if (!isValidPin(request)) {
      return new Response(JSON.stringify({ ok: false, error: 'pin_required' }), {
        status: 401,
        headers: NO_STORE_HEADERS,
      })
    }

    const rawBody = await request.text()
    if (rawBody.length > MAX_PAYLOAD_BYTES) {
      return new Response(JSON.stringify({ error: 'payload_too_large' }), { status: 413, headers: NO_STORE_HEADERS })
    }

    let parsedBody: { action?: unknown; edits?: unknown }
    try {
      parsedBody = JSON.parse(rawBody) as { action?: unknown; edits?: unknown }
    } catch {
      return new Response(JSON.stringify({ error: 'invalid_json' }), { status: 400, headers: NO_STORE_HEADERS })
    }

    if (parsedBody?.action === 'verify') {
      return new Response(JSON.stringify({ ok: true, verified: true }), {
        status: 200,
        headers: NO_STORE_HEADERS,
      })
    }

    if (!hasBlobStore()) {
      return new Response(JSON.stringify({ ok: false, error: 'blob_not_configured' }), {
        status: 503,
        headers: NO_STORE_HEADERS,
      })
    }

    const cleanEdits = sanitizeEditsMap(parsedBody?.edits)
    if (!cleanEdits) {
      return new Response(JSON.stringify({ error: 'invalid_edits_map' }), { status: 400, headers: NO_STORE_HEADERS })
    }

    const payload: SlideEditsPayload = {
      version: 1,
      updatedAt: new Date().toISOString(),
      edits: cleanEdits,
    }

    await put(BLOB_PATHNAME, JSON.stringify(payload), {
      access: 'private',
      allowOverwrite: true,
      addRandomSuffix: false,
      contentType: 'application/json',
    })

    return new Response(JSON.stringify({ ok: true, ...payload }), { status: 200, headers: NO_STORE_HEADERS })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to save slide edits'
    return new Response(JSON.stringify({ error: message }), { status: 500, headers: NO_STORE_HEADERS })
  }
}
