import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import z from 'zod'
import { ShortUrlNotFound } from '@/app/functions/errors/short-url-not-found'
import { incrementUrlAccess } from '@/app/functions/increment-url-access'
import { isRight, unwrapEither } from '@/infra/shared/either'

export const incrementUrlAccessRoute: FastifyPluginAsyncZod = async server => {
  server.patch(
    '/urls/:slug/access-count',
    {
      schema: {
        summary: 'Increment URL Access Count',
        params: z.object({
          slug: z.string().min(1, 'Slug is required'),
        }),
        response: {
          200: z.object({
            id: z.string(),
            originalUrl: z.url(),
            slug: z.string(),
            shortUrl: z.string(),
            accessCount: z.number(),
            createdAt: z.date(),
          }),
          404: z.object({ message: z.string() }),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { slug } = request.params

      const result = await incrementUrlAccess({ slug })

      if (isRight(result)) {
        const data = unwrapEither(result)

        const shortUrl = `${request.protocol}://${request.hostname}/${data.slug}`

        return reply.status(200).send({
          ...data,
          shortUrl,
        })
      }

      const error = unwrapEither(result)

      if (error instanceof ShortUrlNotFound) {
        return reply.status(404).send({ message: error.message })
      }

      request.log.error({ error }, 'Error incrementing URL access count')
      return reply.status(500).send({ message: 'Internal server error' })
    }
  )
}
