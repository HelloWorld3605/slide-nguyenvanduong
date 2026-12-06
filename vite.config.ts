import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

function localSlideEditsPlugin(): Plugin {
  const storePath = path.join(os.tmpdir(), 'slide-nguyenvanduong-edits.local.json')
  const jsonHeaders = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, max-age=0',
  }

  return {
    name: 'local-slide-edits-api',
    configureServer(server) {
      server.middlewares.use('/api/edits', (req, res, next) => {
        if (req.method === 'GET') {
          try {
            const content = fs.existsSync(storePath)
              ? fs.readFileSync(storePath, 'utf-8')
              : JSON.stringify({ version: 1, updatedAt: null, edits: {} })
            res.writeHead(200, jsonHeaders)
            res.end(content)
          } catch (err) {
            res.writeHead(500, jsonHeaders)
            res.end(JSON.stringify({ error: err instanceof Error ? err.message : 'Read failed' }))
          }
          return
        }

        if (req.method === 'POST') {
          let raw = ''
          req.on('data', (chunk) => {
            raw += chunk
          })
          req.on('end', () => {
            try {
              const requiredPin = (process.env.EDIT_PIN ?? '').trim()
              if (requiredPin) {
                const providedPin = (req.headers['x-edit-pin'] ?? '').toString().trim()
                if (providedPin !== requiredPin) {
                  res.writeHead(401, jsonHeaders)
                  res.end(JSON.stringify({ ok: false, error: 'pin_required' }))
                  return
                }
              }
              const parsed = JSON.parse(raw || '{}') as {
                action?: unknown
                edits?: Record<string, Record<string, string>>
              }
              if (parsed.action === 'verify') {
                res.writeHead(200, jsonHeaders)
                res.end(JSON.stringify({ ok: true, verified: true }))
                return
              }
              const cleanEdits: Record<string, Record<string, string>> = {}
              if (parsed.edits && typeof parsed.edits === 'object') {
                for (const [slug, fields] of Object.entries(parsed.edits)) {
                  if (fields && typeof fields === 'object' && Object.keys(fields).length > 0) {
                    cleanEdits[slug] = fields
                  }
                }
              }
              const payload = {
                version: 1 as const,
                updatedAt: new Date().toISOString(),
                edits: cleanEdits,
              }
              fs.writeFileSync(storePath, JSON.stringify(payload, null, 2), 'utf-8')
              res.writeHead(200, jsonHeaders)
              res.end(JSON.stringify({ ok: true, ...payload }))
            } catch (err) {
              res.writeHead(400, jsonHeaders)
              res.end(JSON.stringify({ error: err instanceof Error ? err.message : 'Invalid JSON' }))
            }
          })
          return
        }

        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localSlideEditsPlugin()],
})
