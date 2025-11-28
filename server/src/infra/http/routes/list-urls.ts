import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import z from 'zod'
import { listUrls } from '@/app/functions/list-urls'

export const listUrlsRoute: FastifyPluginAsyncZod = async server => {
  server.get(
    '/urls',
    {
      schema: {
        summary: 'List all short URLs',
        response: {
          200: z.array(
            z.object({
              id: z.string(),
              originalUrl: z.url(),
              slug: z.string(),
              shortUrl: z.string(),
              accessCount: z.number(),
              createdAt: z.date(),
            })
          ),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      try {
        const urls = await listUrls()

        const baseUrl = `${request.protocol}://${request.hostname}`

        const response = urls.map(url => ({
          ...url,
          shortUrl: `${baseUrl}/${url.slug}`,
        }))

        return reply.status(200).send(response)
      } catch (error) {
        request.log.error({ err: error }, 'Failed to list short URLs')
        return reply.status(500).send({ message: 'Internal server error' })
      }
    }
  )
}
