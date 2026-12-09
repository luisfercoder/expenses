import { z } from "zod"

export const cardSchema = z.object({
    name: z.string()
        .min(2, "The name must have at least 2 characters")
        .max(50, "The name cannot have more than 50 characters"),
    cutoffDate: z.string()
        .min(1, "The cutoff date is required")
        .max(2, "Must be a number of 1-2 digits (day of the month)")
        .regex(/^\d+$/, "Must be a number"),
    paymentDate: z.string()
        .min(1, "The payment date is required")
        .max(2, "Must be a number of 1-2 digits (day of the month)")
        .regex(/^\d+$/, "Must be a number"),
    creditLimit: z.number()
        .positive("The credit limit must be positive")
        .min(100, "The minimum limit is 100"),
    userId: z.string().min(1, "The userId is required")
})

export type CardFormData = z.infer<typeof cardSchema>