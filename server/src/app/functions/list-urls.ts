import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'

export type ListUrlsOutput = Array<{
  id: string
  originalUrl: string
  slug: string
  accessCount: number
  createdAt: Date
}>

export async function listUrls(): Promise<ListUrlsOutput> {
  const rows = await db
    .select()
    .from(schema.urls)
    .orderBy(schema.urls.createdAt)

  return rows.map(row => ({
    id: row.id,
    originalUrl: row.originalUrl,
    slug: row.slug,
    accessCount: row.accessCount,
    createdAt: row.createdAt,
  }))
}
