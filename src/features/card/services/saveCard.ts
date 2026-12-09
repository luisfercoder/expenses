import { useCardStore } from "../../../stores/cardStore";
import type { CardFormData } from "../domain/cardSchema";

export const saveCard = async (cardData: CardFormData) => {
    await new Promise(resolve => setTimeout(resolve, 500))

    // En una app real, aquí harías un POST a la API
    // const response = await fetch('/api/cards', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(cardData)
    // })
    const addCard = useCardStore.getState().addCard

    const cardWithId = {
        ...cardData,
        name: cardData.name, // Usamos name como ID temporal ya que no hay campo id
        userId: cardData.userId || "1",
        usedBalance: 0
    }
    addCard(cardWithId)
    return cardWithId
}