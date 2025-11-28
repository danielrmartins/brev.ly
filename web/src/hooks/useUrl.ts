import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createUrl, deleteUrl, exportCsv, incrementAccess, listUrls } from '../api/urls'

export type UrlItem = {
  id: string
  originalUrl: string
  slug: string
  shortUrl: string
  accessCount: number
  createdAt: string 
}

export function useListUrls() {
  return useQuery<UrlItem[], Error>({
    queryKey: ['urls'],
    queryFn: async () => {
      const data: UrlItem[] = await listUrls()
      return data
    },
  })
}

export function useDeleteUrl() {
  const qc = useQueryClient()

return useMutation<void, Error, string, { previous?: UrlItem[] }>({
    mutationFn: async (slug: string) => {
      await deleteUrl(slug)
    },

    // otimistically update
    onMutate: async (slug: string) => {
      await qc.cancelQueries({ queryKey: ['urls'] })

      const previous = qc.getQueryData<UrlItem[]>(['urls'])

      qc.setQueryData<UrlItem[] | undefined>(['urls'], old =>
        (old ?? []).filter(item => item.slug !== slug)
      )

      return { previous }
    },

    // rollback em caso de erro
    onError: (err, _slug, context) => {
      if (context?.previous) {
        qc.setQueryData<UrlItem[] | undefined>(['urls'], context.previous)
      }
    },

    // sempre revalida a lista depois
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ['urls'] })
    },
  })
}

export function useIncrementAccess() {
  const qc = useQueryClient()

  return useMutation<UrlItem, Error, string>({
    mutationFn: async (slug: string) => {
      const data: UrlItem = await incrementAccess(slug)
      return data
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['urls'] })
    },
  })
}

export function useExportCsv() {
  return useMutation<{ url?: string; csvUrl?: string } | string, Error, void>({
    mutationFn: async () => {
      const data = await exportCsv()
      return data
    },
  })
}

export function useCreateUrl() {
  const qc = useQueryClient()
  return useMutation<
    { id: string; originalUrl: string; slug: string; accessCount: number; createdAt: string },
    Error,
    { originalUrl: string; slug: string }
  >({
    mutationFn: async (payload) => {
      const res = await createUrl(payload)
      return res.data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['urls'] }),
  })
}
