import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync, existsSync } from 'fs'
import { join } from 'path'
import type { IncomingMessage, ServerResponse } from 'http'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'waitlist-api',
      configureServer(server) {
        server.middlewares.use('/api/waitlist', (req: IncomingMessage, res: ServerResponse) => {
          if (req.method !== 'POST') {
            res.writeHead(405)
            res.end()
            return
          }
          let body = ''
          req.on('data', (chunk: Buffer) => { body += chunk.toString() })
          req.on('end', () => {
            const filePath = join(process.cwd(), 'waitlist.json')
            const existing = existsSync(filePath)
              ? (JSON.parse(readFileSync(filePath, 'utf-8')) as unknown[])
              : []
            try { existing.push(JSON.parse(body) as unknown) } catch { /* ignore */ }
            writeFileSync(filePath, JSON.stringify(existing, null, 2))
            res.writeHead(200, { 'Content-Type': 'application/json' })
            res.end(JSON.stringify({ ok: true }))
          })
        })
      },
    },
  ],
})
