import { Readable } from 'node:stream'
import { uuidv7 } from 'uuidv7'
import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { uploadFileToStorage } from '@/infra/storage/upload-file-to-storage'

type ExportUrlsToCsvInput = {
  baseUrl: string
}

type ExportUrlsToCsvOutput = {
  url: string
}

function escapeCsv(value: string): string {
  const escaped = value.replace(/"/g, '""')
  return `"${escaped}"`
}

export async function exportUrlsToCsv(
  input: ExportUrlsToCsvInput
): Promise<ExportUrlsToCsvOutput> {
  const { baseUrl } = input

  const rows = await db
    .select()
    .from(schema.urls)
    .orderBy(schema.urls.createdAt)

  const header = `${['Original URL,Shortened URL,Access Count,Created At'].join(',')}\n`

  const lines = rows.map(row => {
    const shortUrl = `${baseUrl}/${row.slug}`

    return [
      escapeCsv(row.originalUrl),
      escapeCsv(shortUrl),
      row.accessCount.toString(),
      escapeCsv(row.createdAt.toISOString()),
    ].join(',')
  })

  const csv = header + lines.join('\n')

  const filename = `${uuidv7()}.csv`

  const { url } = await uploadFileToStorage({
    filename,
    contentType: 'text/csv',
    contentStream: Readable.from([csv]),
  })

  return {
    url,
  }
}
