import { useCardStore } from "../../../stores/cardStore";

export const deleteCard = async (name: string) => {
    await new Promise(resolve => setTimeout(resolve, 500))

    const deleteCard = useCardStore.getState().deleteCard

    deleteCard(name)

    return { success: true, name }
}