import { eq } from 'drizzle-orm'
import z from 'zod'
import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { type Either, makeLeft, makeRight } from '@/infra/shared/either'
import { InvalidUrl } from './errors/invalid-url'
import { SlugAlreadyExists } from './errors/slug-already-exists'

const createUrlInput = z.object({
  originalUrl: z.url(),
  slug: z.string().regex(/^[a-zA-Z0-9_-]{3,32}$/, {
    message:
      'Slug must be 3-30 characters long and contain only letters, numbers, underscores, or hyphens',
  }),
})

type CreateUrlInput = z.infer<typeof createUrlInput>

type CreateUrlOutput = {
  id: string
  originalUrl: string
  slug: string
  accessCount: number
  createdAt: Date
}

function normalizeUrl(url: string) {
  if (!/^https?:\/\//i.test(url)) return `https://${url}`
  return url
}

function isValidHttpUrl(url: string) {
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export async function createUrl(
  input: CreateUrlInput
): Promise<Either<InvalidUrl | SlugAlreadyExists, CreateUrlOutput>> {
  const parsed = createUrlInput.safeParse(input)

  if (!parsed.success) {
    return makeLeft(new InvalidUrl())
  }

  const { originalUrl, slug } = parsed.data

  const normalizedUrl = normalizeUrl(originalUrl)

  if (!isValidHttpUrl(normalizedUrl)) {
    return makeLeft(new InvalidUrl())
  }

  const existingUrl = await db.query.urls.findFirst({
    where: eq(schema.urls.slug, slug),
  })

  if (existingUrl) {
    return makeLeft(new SlugAlreadyExists())
  }

  const [row] = await db
    .insert(schema.urls)
    .values({
      originalUrl: normalizedUrl,
      slug,
    })
    .returning()

  return makeRight({
    id: row.id,
    originalUrl: row.originalUrl,
    slug: row.slug,
    accessCount: row.accessCount,
    createdAt: row.createdAt,
  })
}
