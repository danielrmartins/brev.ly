import { eq } from 'drizzle-orm'
import z from 'zod'
import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { type Either, makeLeft, makeRight } from '@/infra/shared/either'
import { ShortUrlNotFound } from './errors/short-url-not-found'

const getUrlInput = z.object({
  slug: z.string().min(1, 'Slug is required'),
})

type GetUrlInput = z.infer<typeof getUrlInput>

type GetUrlOutput = {
  id: string
  originalUrl: string
  slug: string
  accessCount: number
  createdAt: Date
}

export async function getUrl(
  input: GetUrlInput
): Promise<Either<ShortUrlNotFound, GetUrlOutput>> {
  const { slug } = getUrlInput.parse(input)

  const row = await db.query.urls.findFirst({
    where: eq(schema.urls.slug, slug),
  })

  if (!row) {
    return makeLeft(new ShortUrlNotFound())
  }

  return makeRight({
    id: row.id,
    originalUrl: row.originalUrl,
    slug: row.slug,
    accessCount: row.accessCount,
    createdAt: row.createdAt,
  })
}
