import { useCardStore } from "../../../stores/cardStore";
import type { CardFormData } from "../domain/cardSchema";

export const updateCard = async (name: string, cardData: CardFormData) => {
    await new Promise(resolve => setTimeout(resolve, 500))

    const updateCard = useCardStore.getState().updateCard

    updateCard(name, cardData)

    return cardData
}