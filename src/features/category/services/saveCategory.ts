import type { CategoryFormData } from "../domain/categorySchema"
import { useCategoryStore } from "../../../stores/categoryStore"

export const saveCategory = async (categoryData: CategoryFormData) => {
    await new Promise(resolve => setTimeout(resolve, 500))

    // En una app real, aquí harías un POST a la API
    // const response = await fetch('/api/movements', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(movementData)
    // })

    const addCategory = useCategoryStore.getState().addCategory
    
    const categoryWithId = {
        ...categoryData,
        id: Date.now().toString(),
        userId: categoryData.userId.toString(),
        parentId: categoryData.parentId?.toString() || '1',
    }
    addCategory(categoryWithId)

    return categoryWithId
}