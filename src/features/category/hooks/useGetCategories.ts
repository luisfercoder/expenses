import { useEffect, useMemo } from "react"
import { getCategories } from "../services/getCategories"
import { calculateExpensesByCategory } from "../../movement/domain/calculateExpensesByCategory"
import { useCategoryStore } from "../../../stores/categoryStore"
import { useMovementStore } from "../../../stores/movementStore"

export const useGetCategories = () => {
    const categories = useCategoryStore((state) => state.categories)
    const setCategories = useCategoryStore((state) => state.setCategories)
    const loading = useCategoryStore((state) => state.loading)
    const setLoading = useCategoryStore((state) => state.setLoading)
    const movements = useMovementStore((state) => state.movements)

    const expensesByCategory = useMemo(
        () => calculateExpensesByCategory(movements),
        [movements]
    )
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
        expensesByCategory
    }
}