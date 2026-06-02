import Joi from "joi";

export const addToCartSchema = Joi.object({
  productId: Joi.string()
    .pattern(/^[0-9a-fA-F]{24}$/)
    .required()
    .messages({ "string.pattern.base": "productId must be a valid ObjectId" }),
  amount: Joi.number().integer().min(1).optional(),
});
