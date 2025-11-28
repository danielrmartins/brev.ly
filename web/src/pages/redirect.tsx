import { useEffect, useRef } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useIncrementAccess } from "../hooks/useUrl"
import { LinkIcon } from "@phosphor-icons/react"

export function Redirect() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const incrementMutation = useIncrementAccess()

  const calledRef = useRef(false)

  useEffect(() => {
    if (!slug) {
      navigate("/url/not-found")
      return
    }
    
    if (calledRef.current) return
    calledRef.current = true

    let cancelled = false;
    
    (async () => {
      try {
        const data = await incrementMutation.mutateAsync(slug)

        const originalUrl = (data as any)?.originalUrl

        if (!originalUrl) {
          if (!cancelled) navigate("/url/not-found")
          return
        }

        window.location.href = originalUrl
        
      } catch (err) {
        console.error("increment error:", err)
        navigate("/url/not-found")
      }
    })()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-100">
      <div className="max-w-lg bg-white rounded-lg p-8 text-center shadow">
        <div className="flex justify-center mb-4">
          <LinkIcon size={28} className="text-blue-base" />
        </div>
        <h2 className="font-semibold mb-2">Redirecionando...</h2>
        <p className="text-sm text-gray-500 mb-4">
          O link será aberto automaticamente em alguns instantes.
        </p>
        <div className="text-xs">
          <span>Não foi redirecionado? </span>
          <button onClick={() => window.location.reload()} className="text-blue-base underline">
            Acesse aqui
          </button>
        </div>
      </div>
    </div>
  )
}
