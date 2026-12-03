import { useForm } from "react-hook-form"   // ← agregar Controller
import { zodResolver } from "@hookform/resolvers/zod"
import { categorySchema, type CategoryFormData } from "../domain/categorySchema"
import { TextField } from "../../../components/TextField/TextField"
import { Button } from "../../../components/Button/Button"
import { Box, Stack, Typography } from "@mui/material"
import { updateCategory } from "../services/updateCategory"
import { saveCategory } from "../services/saveCategory"

interface CategoryFormProps {
    onSuccess?: () => void
    onCancel?: () => void
    mode?: 'create' | 'edit'
    initialData?: CategoryFormData
}

export const CategoryForm = ({
    onSuccess,
    onCancel,
    mode = 'create',
    initialData
}: CategoryFormProps) => {

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<CategoryFormData>({
        resolver: zodResolver(categorySchema),
        defaultValues: initialData || {
            userId: "1",
            name: "",
            parentId: null
        }
    })


    const onSubmit = async (data: CategoryFormData) => {
        try {
            const payload = { ...data, parentId: data.parentId || null }  // "" → null
            if (mode === 'edit' && payload.id) {
                await updateCategory(payload.id, payload)
            } else {
                await saveCategory(payload)
            }
            onSuccess?.()
        } catch (error) {
            console.error("Error saving category:", error)
        }
    }

    return (
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ p: 2 }}>
            <Stack spacing={2}>
                <Typography variant="h6">
                    {mode === 'edit' ? "Editar Categoría" : "Agregar Categoría"}
                </Typography>

                <TextField
                    label="Nombre"
                    {...register("name")}
                    error={!!errors.name}
                    helperText={errors.name?.message}
                />
                <TextField
                    label="Parent ID (manual) - Opcional"
                    {...register("parentId")}
                    error={!!errors.parentId}
                    helperText={errors.parentId?.message}
                    placeholder="Dejar vacío para categoría principal"
                />


                <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                    <Button type="submit" variant="primary" disabled={isSubmitting}>
                        {isSubmitting ? "Guardando..." : "Guardar"}
                    </Button>
                    <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
                        Cancelar
                    </Button>
                </Stack>
            </Stack>
        </Box>
    )
}