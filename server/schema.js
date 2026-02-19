import Joi from "joi";

export const productSchema = Joi.object({
    name: Joi.string().trim().required(),
    image: Joi.string().optional(),
    description: Joi.string().trim().required(),
    warranty: Joi.number().min(0).required(),
    price: Joi.number().min(0).required(),
    isAvailable: Joi.boolean().optional()
});



export const reviewSchema = Joi.object({
    rating:Joi.number().min(0).max(5).required(),
    comment:Joi.string().required(),
});