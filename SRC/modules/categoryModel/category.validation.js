import Joi from "joi";

export const createCategorySchema = Joi.object({
  name: Joi.string().min(3).max(20).required(),
  status: Joi.string().valid("active", "not_active").optional(),
});

export const updateCategorySchema = Joi.object({
  name: Joi.string().min(3).max(20).optional(),
  status: Joi.string().valid("active", "not_active").optional(),
});
