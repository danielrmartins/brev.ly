import { CopyIcon, DownloadSimpleIcon, LinkIcon, TrashIcon } from "@phosphor-icons/react"
import { useDeleteUrl, useExportCsv, useListUrls } from "../hooks/useUrl"
import { useState } from "react"
import { toast } from "react-hot-toast"
import { CustomToast } from "./ui/custom-toast"
import { Link } from "react-router-dom"

function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-3 py-8">
      <LinkIcon size={32} className="text-gray-400" />
      <div className="text-xs text-gray-500">AINDA NÃO EXISTEM LINKS CADASTRADOS</div>
    </div>
  )
}

export function LinksCard() {
  const { data, isLoading, isError } = useListUrls()
  const deleteMutation = useDeleteUrl()
  const exportMutation = useExportCsv()

  const [deletingSlug, setDeletingSlug] = useState<string | null>(null)

  async function handleDelete(slug: string) {
    const confirmed = confirm("Tem certeza que deseja deletar este link?")
    if (!confirmed) return

    try {
      setDeletingSlug(slug)
      await deleteMutation.mutateAsync(slug)
      setDeletingSlug(null)
    } catch (error) {
      setDeletingSlug(null)
      console.error("Erro ao deletar o link:", error)
      alert("Erro ao deletar o link. Tente novamente mais tarde.")
    }
  }

  async function handleCopy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
       toast.custom((t) => (
      <CustomToast
        t={t}
        title="Link copiado com sucesso"
        message={`O link ${text} foi copiado para a área de transferência.`}
      />
    ));
    } catch {
      alert("Não foi possível copiar o link")
    }
  }

  async function handleExportCsv() {
    try {
      const res = await exportMutation.mutateAsync()

      const csvUrl =
        (res as any)?.csvUrl ?? (res as any)?.url ?? (typeof res === "string" ? res : undefined)

      if (!csvUrl) {
        toast.error("Não foi possível gerar o CSV.")
        return
      }

      window.open(csvUrl, "_blank")
      toast.success("CSV gerado. O download vai abrir em nova aba.")
    } catch (err) {
      console.error("Erro ao exportar CSV:", err)
      toast.error("Erro ao gerar o CSV. Tente novamente.")
    }
  }

  return (
    <div className="scrollbar-blue-base scroll-p-2 max-h-[600px] overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg text-gray-600">Meus links</h3>
        <button onClick={handleExportCsv} className="flex items-center gap-1.5 text-sm font-semibold bg-gray-200 border border-gray-200 p-2 rounded-md text-gray-500">
          <DownloadSimpleIcon size={16} className="text-gray-600" />
          Baixar CSV</button>
      </div>

      <div className="border-t border-gray-200"></div>

      <div className="py-4">
        {/* LOADING */}
        {isLoading && (
          <div className="text-center text-gray-400 text-sm">Carregando...</div>
        )}
        {/* ERRO */}
        {isError && (
          <div className="text-center text-red-500 text-sm">
            Erro ao carregar os links.
          </div>
        )}
        
        {/* LISTA VAZIA */}
        {!isLoading && data && data.length === 0 && <EmptyState />}

        {/* LISTA COM ITENS */}
        {!isLoading && data && data.length > 0 && (
          <ul className="flex flex-col gap-4">
            {data.map((url) => (
              <li key={url.id} className="flex items-center justify-between border-b border-gray-200 last:border-b-0 pb-3">
                <div>
                  <a href={`/${url.slug}`} target="_blank" rel="noopener noreferrer" className="text-blue-base font-medium hover:underline text-sm">{url.shortUrl}</a>
                  <p className="text-gray-500 text-xs">{url.originalUrl}</p>
                </div>

                <div className="flex items-center gap-1" >
                  <p className="text-gray-500 text-sm px-2">{url.accessCount} acessos</p>
                  <div>
                    <button className="bg-gray-200 rounded-md p-2 border" >
                      <CopyIcon size={16} className="text-gray-600" onClick={() => handleCopy(url.originalUrl)} />
                    </button>
                  </div>
                  <div>
                    <button className="bg-gray-200 rounded-md p-2 border" onClick={() => handleDelete(url.slug)} disabled={deletingSlug === url.slug}>
                    <TrashIcon size={16} className="text-gray-600"/>
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
