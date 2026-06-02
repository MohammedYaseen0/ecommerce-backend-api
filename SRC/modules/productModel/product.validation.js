import Joi from "joi";

const objectId = Joi.string()
  .pattern(/^[0-9a-fA-F]{24}$/)
  .messages({ "string.pattern.base": "must be a valid ObjectId" });

export const createProductSchema = Joi.object({
  name: Joi.string().min(3).max(50).required(),
  discription: Joi.string().min(10).required(),
  categoryId: objectId.required(),
  price: Joi.number().greater(0).required(),
  deiscuont: Joi.number().min(0).max(100).optional(),
  stock: Joi.number().integer().min(0).optional(),
  colors: Joi.array().items(Joi.string().min(1)).optional(),
  sizes: Joi.string().valid("small", "medium", "large").optional(),
  status: Joi.string().valid("active", "not_active").optional(),
});
