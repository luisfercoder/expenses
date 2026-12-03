import { Card, CardContent, Grid, IconButton, Stack, Typography } from "@mui/material"
import { useCategories } from "../../category/hooks/useCategories"
import { Button } from "../../../components/Button/Button"
import { Edit as EditIcon, Delete as DeleteIcon } from "@mui/icons-material"
import { useState } from "react"
import { deleteCategory } from "../../category/services/deleteCategory"
import { Modal } from "../../../components/Modal/Modal"
import { CategoryForm } from "../../category/components/CategoryForm"

export const CategoriesSection = () => {
    const { categories, loading } = useCategories()
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<'create' | 'edit'>('create')
    const [selectedCategory, setSelectedCategory] = useState<any>(null)

    const handleAdd = () => {
        setModalMode('create')
        setIsModalOpen(true)
        setSelectedCategory(null)
    }

    const handleEdit = (category: any) => {
        setModalMode('edit')
        setIsModalOpen(true)
        setSelectedCategory(category)
    }

    const handleDelete = (id: string) => {
        if (window.confirm('Are you sure you want to delete this category?')) {
            try {
                deleteCategory(id)
            } catch (error) {
                console.error('Error deleting category:', error)
            }
        }
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setSelectedCategory(null)
    }

    const handleCategorySaved = () => {
        setIsModalOpen(false)
        setSelectedCategory(null)
    }

    if (loading) {
        return <Typography>Loading categories...</Typography>
    }

    return (
        <>
            <Card>
                <CardContent>
                    <Stack sx={{ mb: 2, justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="h6">Categories</Typography>
                        <Button variant="primary" onClick={handleAdd}>Agregar Categoria</Button>
                    </Stack>
                    <Grid container spacing={2}>
                        {categories.map((category) => (
                            <Grid key={category.id} size={{ xs: 12, sm: 6, md: 4 }}>
                                <Card variant="outlined" sx={{ p: 2 }}>
                                    <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Typography variant="subtitle1">{category.name}</Typography>
                                        <Stack direction="row" spacing={1}>
                                            <IconButton size="small" onClick={() => handleEdit(category)}>
                                                <EditIcon fontSize="small" />
                                            </IconButton>
                                            <IconButton size="small" color="error" onClick={() => handleDelete(category.id)}>
                                                <DeleteIcon fontSize="small" />
                                            </IconButton>
                                        </Stack>
                                        {category.parentId && (
                                            <Typography variant="caption" color="textSecondary">
                                                Parent: {category.parentId}
                                            </Typography>
                                        )}
                                    </Stack>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </CardContent>
            </Card>

            <Modal open={isModalOpen} onClose={handleCloseModal} title={modalMode === 'create' ? 'Add Category' : 'Edit Category'} actions={null}>
                <CategoryForm mode={modalMode} initialData={selectedCategory} onSuccess={handleCategorySaved} onCancel={handleCloseModal} />
            </Modal>
        </>
    )
}