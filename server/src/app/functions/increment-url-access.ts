import { eq, sql } from 'drizzle-orm'
import z from 'zod'
import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { type Either, makeLeft, makeRight } from '@/infra/shared/either'
import { ShortUrlNotFound } from './errors/short-url-not-found'

const incrementUrlAccessInput = z.object({
  slug: z.string().min(1, 'Slug is required'),
})

type IncrementUrlAccessInput = z.infer<typeof incrementUrlAccessInput>

type IncrementUrlAccessOutput = {
  id: string
  originalUrl: string
  slug: string
  accessCount: number
  createdAt: Date
}

export async function incrementUrlAccess(
  input: IncrementUrlAccessInput
): Promise<Either<ShortUrlNotFound, IncrementUrlAccessOutput>> {
  const { slug } = incrementUrlAccessInput.parse(input)

  const [row] = await db
    .update(schema.urls)
    .set({
      accessCount: sql`${schema.urls.accessCount} + 1`,
    })
    .where(eq(schema.urls.slug, slug))
    .returning()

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
