import { Readable } from 'node:stream'
import { Upload } from '@aws-sdk/lib-storage'
import z from 'zod'
import { env } from '@/env'
import { r2 } from './client'

const uploadFileToStorageInput = z.object({
  filename: z.string(),
  contentType: z.string(),
  contentStream: z.instanceof(Readable),
})

type UploadFileToStorageInput = z.infer<typeof uploadFileToStorageInput>

export async function uploadFileToStorage(input: UploadFileToStorageInput) {
  const { filename, contentType, contentStream } =
    uploadFileToStorageInput.parse(input)

  const key = `exports/${filename}`

  const upload = new Upload({
    client: r2,
    params: {
      Key: key,
      Bucket: env.CLOUDFLARE_BUCKET,
      Body: contentStream,
      ContentType: contentType,
    },
  })

  await upload.done()

  return {
    key,
    url: new URL(key, env.CLOUDFLARE_PUBLIC_URL).toString(),
  }
}
