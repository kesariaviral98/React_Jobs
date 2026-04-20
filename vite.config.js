import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { Buffer } from 'node:buffer'
import { randomUUID } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

const jobsFilePath = path.resolve(process.cwd(), 'src/jobs.json')

const sendJson = (res, statusCode, data) => {
  res.statusCode = statusCode
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(data))
}

const readJobsFile = async () => {
  const raw = await readFile(jobsFilePath, 'utf-8')
  const parsed = JSON.parse(raw)

  return {
    jobs: Array.isArray(parsed.jobs) ? parsed.jobs : [],
    file: parsed,
  }
}

const writeJobsFile = async (file) => {
  await writeFile(jobsFilePath, `${JSON.stringify(file, null, 2)}\n`)
}

const readRequestBody = async (req) => {
  const chunks = []

  for await (const chunk of req) {
    chunks.push(chunk)
  }

  const raw = Buffer.concat(chunks).toString('utf-8')
  return raw ? JSON.parse(raw) : {}
}

const jobsApiPlugin = () => ({
  name: 'jobs-api',
  configureServer(server) {
    server.middlewares.use('/api/jobs', async (req, res) => {
      const url = new URL(req.url ?? '/', 'http://localhost:5173')
      const segments = url.pathname.split('/').filter(Boolean)
      const jobId = segments[0]

      try {
        const { jobs, file } = await readJobsFile()

        if (req.method === 'GET' && !jobId) {
          return sendJson(res, 200, jobs)
        }

        if (req.method === 'GET' && jobId) {
          const job = jobs.find((item) => item.id === jobId)
          return job
            ? sendJson(res, 200, job)
            : sendJson(res, 404, { message: 'Job not found' })
        }

        if (req.method === 'POST' && !jobId) {
          const body = await readRequestBody(req)
          const newJob = { id: randomUUID(), ...body }
          file.jobs = [...jobs, newJob]
          await writeJobsFile(file)
          return sendJson(res, 201, newJob)
        }

        if (req.method === 'PUT' && jobId) {
          const body = await readRequestBody(req)
          const jobIndex = jobs.findIndex((item) => item.id === jobId)

          if (jobIndex === -1) {
            return sendJson(res, 404, { message: 'Job not found' })
          }

          const updatedJob = { ...body, id: jobId }
          file.jobs = jobs.map((item, index) =>
            index === jobIndex ? updatedJob : item
          )
          await writeJobsFile(file)
          return sendJson(res, 200, updatedJob)
        }

        if (req.method === 'DELETE' && jobId) {
          const job = jobs.find((item) => item.id === jobId)

          if (!job) {
            return sendJson(res, 404, { message: 'Job not found' })
          }

          file.jobs = jobs.filter((item) => item.id !== jobId)
          await writeJobsFile(file)
          return sendJson(res, 200, job)
        }

        return sendJson(res, 405, { message: 'Method not allowed' })
      } catch (error) {
        return sendJson(res, 500, {
          message: error instanceof Error ? error.message : 'Internal server error',
        })
      }
    })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), jobsApiPlugin()],
})
