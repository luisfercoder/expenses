import { useEffect } from "react"
import { getCategories } from "../services/getCategories"
import { useCategoryStore } from "../../../stores/categoryStore"

export const useCategories = () => {
    const categories = useCategoryStore((state) => state.categories)
    const setCategories = useCategoryStore((state) => state.setCategories)
    const loading = useCategoryStore((state) => state.loading)
    const setLoading = useCategoryStore((state) => state.setLoading)


    useEffect(() => {
        const loadCategories = async () => {
            try {
                setLoading(true)
                const categoriesData = await getCategories()
                setCategories(categoriesData)
            } catch (error) {
                console.error('Error fetching categories:', error)
            } finally {
                setLoading(false)
            }
        }
        loadCategories()

    }, [])

    return {
        categories,
        loading,
    }
}