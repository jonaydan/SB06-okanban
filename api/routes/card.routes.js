import express from 'express'
import { getAll, getById, getAllByListId, create, update, deleteById } from '../controllers/card.controller.js'
import { validateId } from '../middlewares/common.middleware.js'
import { validateCardCreation, validateCardUpdate } from '../middlewares/card.middleware.js'

const router = express.Router()

// Mes routes pour les cards
router.get('/', getAll) // Récupére toutes les cards
router.get('/:id', validateId, getById) // Récupére une card
router.get('/by-list/:id', validateId, getAllByListId) // Récupére toutes les cards d'une liste
router.post('/', validateCardCreation, create) // Création d'une card
router.patch('/:id', validateId, validateCardUpdate, update) // Modification d'une card
router.delete('/:id', validateId, deleteById) // Suppression d'une card

export default router