import { useCategoryStore } from "../../../stores/categoryStore"
import type { CategoryFormData } from "../domain/categorySchema"

export const updateCategory = async (id: string, categoryData: CategoryFormData) => {

    const updateCategory = useCategoryStore.getState().updateCategory

    updateCategory(id, categoryData)

    return categoryData
}