import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import z from 'zod'
import { deleteUrl } from '@/app/functions/delete-url'
import { ShortUrlNotFound } from '@/app/functions/errors/short-url-not-found'
import { isRight, unwrapEither } from '@/infra/shared/either'

export const deleteUrlRoute: FastifyPluginAsyncZod = async server => {
  server.delete(
    '/urls/:slug',
    {
      schema: {
        summary: 'Delete a short URL',
        params: z.object({
          slug: z.string(),
        }),
        response: {
          204: z.null().describe('Short URL deleted successfully'),
          404: z.object({ message: z.string() }),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { slug } = request.params

      const result = await deleteUrl({ slug })

      if (isRight(result)) {
        return reply.status(204).send()
      }

      const error = unwrapEither(result)

      if (error instanceof ShortUrlNotFound) {
        return reply.status(404).send({ message: error.message })
      }

      request.log.error({ err: error }, 'Failed to delete short URL')
      return reply.status(500).send({ message: 'Internal server error' })
    }
  )
}
