import Joi from "joi"
import { StatusCodes } from "http-status-codes"

export function validateCardCreation(req, res, next) {
    //Schéma JOI
    const createCardSchema = Joi.object({
        content: Joi.string().required(),
        position: Joi.number().integer().required(),
        color: Joi.string().length(7),
        list_id: Joi.number().integer().required()
    })

    // Validation du Schéma
    const validation = createCardSchema.validate(req.body)
    if(validation.error) {
        res.status(StatusCodes.BAD_REQUEST).json(validation.error)
        return
    }

    next()

}

export function validateCardUpdate(req, res, next) {
    //Schéma JOI
    const updateCardSchema = Joi.object({
        content: Joi.string(),
        position: Joi.number().integer(),
        color: Joi.string().min(7).max(7),
        list_id: Joi.number().integer()
    })

    // Validation du Schéma
    const validation = updateCardSchema.validate(req.body)
    if(validation.error) {
        res.status(StatusCodes.BAD_REQUEST).json(validation.error)
        return
    }

    next()

}