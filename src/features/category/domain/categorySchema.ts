import { z } from 'zod'

export const categorySchema = z.object({
    id: z.string().optional(),
    userId: z.string().min(1, "El userId es requerido"),
    name: z.string()
        .min(2, "El nombre debe tener al menos 2 caracteres")
        .max(50, "El nombre no puede tener más de 50 caracteres"),
    parentId: z.string().nullable().optional()
})

export type CategoryFormData = z.infer<typeof categorySchema>