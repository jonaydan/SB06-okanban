import { List } from '../models/index.js'

// Récupération de toutes les listes
export async function getAll(req, res) {
    try {
        const lists = await List.findAll()
        res.status(200).json(lists)
    } catch(error) {
        res.status(500).json({error})
    }
}

// Récupération d'une seule liste
export async function getById(req, res) {

    try {
        const list = await List.findByPk(req.params.id)
        if(!list) {
            return res.status(404).json({error: "List not found"})
        }
        res.status(200).json(list)
    } catch(error) {
        res.status(500).json({error})
    }
    
}

// Création d'une liste
export async function create(req, res) {
    try {
        const list = await List.create(req.body)
        res.status(200).json(list)
    } catch (error) {
        res.status(500).json({error})
    }
}

// Mise à jour d'une liste
export async function updateById(req, res) {
    const id = req.params.id

    try {
        const [ updatedCount, updatedList ] = await List.update(req.body, {
            where: {id},
            returning: true
        })

        if(updatedCount === 0) {
            return res.status(404).json({error: "List not found"})
        }

        const updatedItem = updatedList[0]
        res.status(200).json(updatedItem)
    } catch (error) {
        res.status(500).json({error})
    }

}

// Suppression d'une liste
export async function deleteById(req, res) {
    const id = req.params.id
    try {
        const deletedCount = await List.destroy({where: {id}})
        if(deletedCount === 0) {
            return res.status(404).json({error: "List not found"})
        }
        res.status(200).json({message: `La liste ${id} a été supprimé avec succès`})
    } catch(error) {
        res.status(500).json({error})
    }
}