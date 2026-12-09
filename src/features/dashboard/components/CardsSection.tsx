import { Card, CardContent, Grid, IconButton, Stack, Typography } from "@mui/material"
import { Delete as DeleteIcon, Edit as EditIcon } from "@mui/icons-material"
import { useCards } from "../../card/hooks/useCards"
import { useState } from "react"
import { deleteCard } from "../../card/services/deleteCard"
import { Button } from "../../../components/Button/Button"
import { Modal } from "../../../components/Modal/Modal"
import { CardForm } from "../../card/components/CardForm"

export const CardsSection = () => {
    const { cards, loading, totalUsedBalance } = useCards()
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<'create' | 'edit'>('create')
    const [selectedCard, setSelectedCard] = useState<any>(null)

    const handleAdd = () => {
        setModalMode('create')
        setSelectedCard(null)
        setIsModalOpen(true)
    }
    const handleEdit = (card: any) => {
        setModalMode('edit')
        setSelectedCard(card)
        setIsModalOpen(true)
    }
    const handleDelete = async (name: string) => {
        if (window.confirm(`¿Estás seguro de eliminar esta tarjeta?`)) {
            try {
                await deleteCard(name)
            } catch (error) {
                console.error('Error deleting card:', error)
            }
        }
    }

    const handleModalClose = () => {
        setIsModalOpen(false)
        setSelectedCard(null)
    }

    const handleCardSaved = () => {
        setIsModalOpen(false)
        setSelectedCard(null)
    }

    if (loading) {
        return <Typography>Loading...</Typography>
    }

    return (
        <>
            <Card sx={{ mt: 3 }}>
                <CardContent>
                    <Stack direction="row" sx={{ mb: 2, justifyContent: 'space-between' }}>
                        <Typography variant="h6">Tarjetas</Typography>
                        <Button variant="primary" onClick={handleAdd}>
                            Agregar Tarjeta
                        </Button>
                    </Stack>

                    <Typography variant="body1" sx={{ mb: 2 }}>
                        Total saldo utilizado: ${totalUsedBalance}
                    </Typography>

                    <Grid container spacing={2}>
                        {cards.map((card) => (
                            <Grid size={{ xs: 12, sm: 6 }} key={card.name}>
                                <Card variant="outlined" sx={{ p: 2 }}>
                                    <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Stack spacing={1}>
                                            <Typography variant="subtitle1">{card.name}</Typography>
                                            <Typography variant="body2">
                                                Saldo: ${card.usedBalance} / ${card.creditLimit}
                                            </Typography>
                                            <Typography variant="body2" color="textSecondary">
                                                Corte: {card.cutoffDate} | Pago: {card.paymentDate}
                                            </Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={1}>
                                            <IconButton
                                                size="small"
                                                onClick={() => handleEdit(card)}
                                            >
                                                <EditIcon fontSize="small" />
                                            </IconButton>
                                            <IconButton
                                                size="small"
                                                color="error"
                                                onClick={() => handleDelete(card.name)}
                                            >
                                                <DeleteIcon fontSize="small" />
                                            </IconButton>
                                        </Stack>
                                    </Stack>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </CardContent>
            </Card>

            <Modal open={isModalOpen}
                onClose={handleModalClose}
                title={modalMode === 'edit' ? "Editar Tarjeta" : "Agregar Tarjeta"}
                actions={null}>
                <CardForm
                    mode={modalMode}
                    initialData={selectedCard}
                    onSuccess={handleCardSaved}
                    onCancel={handleModalClose} />
            </Modal>
        </>
    )
}