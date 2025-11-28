import { Link } from "react-router-dom"

export function UrlNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-100">
      <div className="max-w-lg bg-white rounded-lg p-8 text-center shadow">
        <h1 className="text-4xl font-bold text-blue-base mb-4">404</h1>
        <h2 className="font-semibold mb-2">Link não encontrado</h2>
        <p className="text-sm text-gray-500 mb-4">
          O link que você está tentando acessar não existe, foi removido ou é inválido.
        </p>
        <Link to="/" className="text-blue-base underline">Voltar para a página inicial</Link>
      </div>
    </div>
  )
}
