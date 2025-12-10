import express from 'express'
import { getAll, getById, create, updateById, deleteById } from '../controllers/list.controller.js'

const router = express.Router()

// Mes routes
router.get('/', getAll) // Récupération de toutes les listes
router.get('/:id', getById) // Récupération d'une liste précise 
router.post('/', create) // Création d'une liste
router.patch('/:id', updateById) // Modification d'une liste (partiellement ou entièrement)
router.delete('/:id', deleteById) // Suppression d'une liste

export default router