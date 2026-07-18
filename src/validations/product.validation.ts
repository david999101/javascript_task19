import Joi from 'joi';
import { Request, Response, NextFunction } from 'express';

const productJoiSchema = Joi.object({
    name: Joi.string().min(2).required(),
    description: Joi.string().min(5).required(),
    price: Joi.number().positive().required(),
    photo: Joi.string().uri().required(),
    category: Joi.string().required()
});

export const validateProduct = (req: Request, res: Response, next: NextFunction) => {
    const { error } = productJoiSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0]?.message });
    }
    next();
};