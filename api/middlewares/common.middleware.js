import { StatusCodes } from "http-status-codes"

// Validation des Id
export function validateId(req, res, next) {
    const id = parseInt(req.params.id)

    if(isNaN(id)) {
        return res.status(400).json({ error: 'Invalid ID' })
    }

    next()
}

// Gestion des erreurs 500
export function errorHandler(err, req, res, next) {
    // On ne rappelle pas next() ici : après avoir envoyé la réponse,
    // appeler next() déclenche une erreur « Cannot set headers after they are sent ».
    if (res.headersSent) {
        return next(err)
    }

    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        error: true,
        message: err.message
    })
}

// Gestion des erreurs 400
export function notFoundHandler(req, res, next) {
    res.status(StatusCodes.NOT_FOUND).json({error: "URL NOT FOUND !"})
}