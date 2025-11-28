import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import z from 'zod'
import { ShortUrlNotFound } from '@/app/functions/errors/short-url-not-found'
import { getUrl } from '@/app/functions/get-url'
import { isRight, unwrapEither } from '@/infra/shared/either'

export const getUrlRoute: FastifyPluginAsyncZod = async server => {
  server.get(
    '/urls/:slug',
    {
      schema: {
        summary: 'Get original URL by slug',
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

      const result = await getUrl({ slug })

      if (isRight(result)) {
        const data = unwrapEither(result)

        return reply.status(200).send({
          ...data,
          shortUrl: `${request.protocol}://${request.hostname}/${data.slug}`,
        })
      }

      const error = unwrapEither(result)

      if (error instanceof ShortUrlNotFound) {
        return reply.status(404).send({ message: error.message })
      }

      request.log.error({ err: error }, 'Failed to get short URL')

      return reply.status(500).send({ message: 'Internal server error' })
    }
  )
}
