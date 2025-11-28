import { eq } from 'drizzle-orm'
import z from 'zod'
import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { type Either, makeLeft, makeRight } from '@/infra/shared/either'
import { ShortUrlNotFound } from './errors/short-url-not-found'

const deleteUrlInput = z.object({
  slug: z.string().min(1),
})

type DeleteUrlInput = z.infer<typeof deleteUrlInput>
type DeleteUrlOutput = {
  id: string
  originalUrl: string
  slug: string
  accessCount: number
  createdAt: Date
}

export async function deleteUrl(
  input: DeleteUrlInput
): Promise<Either<ShortUrlNotFound, DeleteUrlOutput>> {
  const { slug } = deleteUrlInput.parse(input)

  const [deleted] = await db
    .delete(schema.urls)
    .where(eq(schema.urls.slug, slug))
    .returning()

  if (!deleted) {
    return makeLeft(new ShortUrlNotFound())
  }

  return makeRight({
    id: deleted.id,
    originalUrl: deleted.originalUrl,
    slug: deleted.slug,
    accessCount: deleted.accessCount,
    createdAt: deleted.createdAt,
  })
}
