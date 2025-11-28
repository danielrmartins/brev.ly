import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import z from 'zod'
import { createUrl } from '@/app/functions/create-url'
import { InvalidUrl } from '@/app/functions/errors/invalid-url'
import { SlugAlreadyExists } from '@/app/functions/errors/slug-already-exists'
import { isRight, unwrapEither } from '@/infra/shared/either'

export const addUrlRoute: FastifyPluginAsyncZod = async server => {
  server.post(
    '/urls',
    {
      schema: {
        summary: 'Create a short URL',
        body: z.object({
          originalUrl: z.string().min(1, 'URL is required'),
          slug: z.string().min(1, 'Slug is required'),
        }),
        response: {
          201: z.object({
            id: z.string(),
            originalUrl: z.url(),
            slug: z.string(),
            shortUrl: z.string(),
            accessCount: z.number(),
            createdAt: z.date(),
          }),
          400: z.object({ message: z.string() }),
          409: z.object({ message: z.string() }),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { originalUrl, slug } = request.body

      const result = await createUrl({ originalUrl, slug })

      if (isRight(result)) {
        const data = unwrapEither(result)
        return reply.status(201).send({
          ...data,
          shortUrl: `${request.protocol}://${request.hostname}/${data.slug}`,
        })
      }

      const error = unwrapEither(result)

      if (error instanceof InvalidUrl) {
        return reply.status(400).send({ message: error.message })
      }

      if (error instanceof SlugAlreadyExists) {
        return reply.status(409).send({ message: error.message })
      }

      request.log.error({ err: error }, 'Failed to create short URL')
      return reply.status(500).send({ message: 'Internal server error' })
    }
  )
}
