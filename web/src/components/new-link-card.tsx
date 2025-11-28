import z from "zod";
import { Input } from "./ui/Input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateUrl } from "../hooks/useUrl";
import type { AxiosError } from "axios";

const createUrlSchema = z.object({
  originalUrl: z
    .string()
    .min(1, 'URL é obrigatória'),
  slug: z
    .string()
    .regex(/^[a-zA-Z0-9_-]{3,32}$/, {
      message:
        'Slug deve ter 3-32 caracteres e conter apenas letras, números, _ ou -',
    }),
})

type CreateUrlForm = z.infer<typeof createUrlSchema>


export function NewLinkCard() {
  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm<CreateUrlForm>({
    resolver: zodResolver(createUrlSchema),
  });

  const createMutation = useCreateUrl();

  async function onSubmit(data: CreateUrlForm) {
    try {
      await createMutation.mutateAsync(data)
      reset()
    } catch (error) {
      const err = error as AxiosError<any>
      const message = err.response?.data?.message || 'Erro ao criar o link.'

      if (message.toLowerCase().includes("slug")) {
        setError("slug", { type: "server", message })
        return
      }

      setError("originalUrl", { type: "server", message })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h3 className="text-lg text-gray-600 mb-4">Novo link</h3>

      <Input label="Link Original" placeholder="www.exemplo.com.br" {...register("originalUrl")} error={errors.originalUrl?.message} />
      <Input label="Link Encurtado" placeholder="brev.ly/" {...register("slug")} error={errors.slug?.message} />
      
      <button type="submit" disabled={isSubmitting || createMutation.isPending} className="w-full bg-blue-base text-white py-3 rounded-md hover:bg-blue-dark disabled:opacity-60">
        Salvar link
      </button>
    </form>
  )
}
