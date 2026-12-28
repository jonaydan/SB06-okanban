import { Card } from '../models/index.js'
import { StatusCodes } from 'http-status-codes'

// Récupération de toutes les cards
// Ici, nous avons mis un underscore "_" devant req pour signifier que nous ne l'utilisons pas. 
// C'est facultatif mais permet d'avoir une meilleure clareté quand on travaille en équipe
export async function getAll(_req, res, next) {

    try {
        const cards = await Card.findAll()
        res.status(StatusCodes.OK).json(cards)
    } catch (error) {
        next(error)
    }

}

// Récupération de toutes les cards qui sont dans une liste définie
export async function getAllByListId(req, res, next) {
    const list_id = parseInt(req.params.id)

    try {
        const cards = await Card.findAll({
            where: { list_id },
            include: req.query.include ?? ""
        })
        res.status(StatusCodes.OK).json(cards)
    } catch (error) {
        next(error)
    }
}

export async function getById(req, res, next) {
    const id = parseInt(req.params.id)
    try {
        const card = await Card.findByPk(id)
        
        if(!card) {
            return res.status(404).json({error: "Card not found"})
        }

        res.status(StatusCodes.OK).json(card)
    } catch (error) {
        next(error)
    }

}

export async function create(req, res, next) {
    try {
        const card = await Card.create(req.body)
        res.status(StatusCodes.OK).json(card)
    } catch(error) {
        next(error)
    }

}

export async function update(req, res, next) {
    const id = parseInt(req.params.id)

    try {
        const [ updatedCount, updatedCard ] = await Card.update(req.body, {
            where: {id},
            returning: true
        })

        if(updatedCount === 0) {
            return res.status(StatusCodes.NOT_FOUND).json({error: "Card not found"})
        }

        const updatedItem = updatedCard[0]
        res.status(StatusCodes.OK).json(updatedItem)
    } catch (error) {
        next(error)
    }
}
// Suppression d'une card
export async function deleteById(req, res) {
    const id = parseInt(req.params.id)

    try {
        const deletedCount = await Card.destroy({where: {id}})
        if(deletedCount === 0) {
            return res.status(StatusCodes.NOT_FOUND).json({error: "Card not found"})
        }
        res.status(StatusCodes.OK).json({message: `La carte ${id} a été supprimé avec succès`})
    } catch(error) {
        next(error)
    }
}