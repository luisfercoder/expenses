import { useCategoryStore } from "../../../stores/categoryStore"

export const deleteCategory = async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // En una app real, aquí harías un DELETE a la API
    // const response = await fetch(`/api/categories/${id}`, {
    //     method: 'DELETE'
    // })
    
    const deleteCategory = useCategoryStore.getState().deleteCategory
    deleteCategory(id)
    
    return { success: true , id}
}