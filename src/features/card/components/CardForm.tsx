import { useForm } from "react-hook-form"
import { cardSchema, type CardFormData } from "../domain/cardSchema"
import { zodResolver } from "@hookform/resolvers/zod"
import { updateCard } from "../services/updateCard"
import { saveCard } from "../services/saveCard"
import { Box, Stack, Typography } from "@mui/material"
import { TextField } from "../../../components/TextField/TextField"
import { Button } from "../../../components/Button/Button"

interface CardFormProps {
    onSuccess?: () => void
    onCancel?: () => void
    mode?: 'create' | 'edit'
    initialData?: CardFormData
}

export const CardForm = ({ onSuccess, onCancel, mode = 'create', initialData }: CardFormProps) => {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CardFormData>({
        resolver: zodResolver(cardSchema),
        defaultValues: initialData || {
            userId: "1",
            name: "",
            cutoffDate: "15",
            paymentDate: "20",
            creditLimit: 10000
        }
    })

    const onSubmit = async (data: CardFormData) => {
        try {
            if (mode === 'edit' && initialData?.name) {
                await updateCard(initialData.name, data)
            } else {
                await saveCard(data)
            }
            onSuccess?.()
        } catch (error) {
            console.error("Error saving card:", error)
        }
    }
    return (
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ p: 2 }}>
            <Stack spacing={2}>
                <Typography variant="h6">
                    {mode === 'edit' ? "Editar Tarjeta" : "Agregar Tarjeta"}
                </Typography>

                <TextField label="Nombre" {...register("name")} error={!!errors.name} helperText={errors.name?.message} />

                <TextField
                    label="Fecha de Corte (día del mes)"
                    type="number"
                    {...register("cutoffDate")}
                    error={!!errors.cutoffDate}
                    helperText={errors.cutoffDate?.message}
                    placeholder="Ej: 15"
                />

                <TextField
                    label="Fecha de Pago (día del mes)"
                    type="number"
                    {...register("paymentDate")}
                    error={!!errors.paymentDate}
                    helperText={errors.paymentDate?.message}
                    placeholder="Ej: 20"
                />

                <TextField
                    label="Límite de Crédito"
                    type="number"
                    {...register("creditLimit", { valueAsNumber: true })}
                    error={!!errors.creditLimit}
                    helperText={errors.creditLimit?.message}
                    placeholder="Ej: 10000"
                />

                <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                    <Button
                        type="submit"
                        variant="primary"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Guardando..." : "Guardar"}
                    </Button>
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={onCancel}
                        disabled={isSubmitting}
                    >
                        Cancelar
                    </Button>
                </Stack>
            </Stack>
        </Box>
    )
}