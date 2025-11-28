import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import z from 'zod'
import { exportUrlsToCsv } from '@/app/functions/export-urls-to-csv'

export const exportUrlsRoute: FastifyPluginAsyncZod = async server => {
  server.post(
    '/urls/export',
    {
      schema: {
        summary: 'Export URLs to CSV',
        response: {
          201: z.object({
            csvUrl: z.url().describe('URL to download the exported CSV file'),
          }),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      try {
        const baseUrl = `${request.protocol}://${request.hostname}`

        const { url } = await exportUrlsToCsv({ baseUrl })

        return reply.status(201).send({ csvUrl: url })
      } catch (error) {
        request.log.error({ err: error }, 'Error exporting URLs to CSV:')
        return reply.status(500).send({ message: 'Internal Server Error' })
      }
    }
  )
}
