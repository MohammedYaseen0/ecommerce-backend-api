import Joi from "joi";

export const createUserSchema = Joi.object({
  name: Joi.string().min(3).max(20).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(4).required(),
  phone: Joi.string()
    .pattern(/^[0-9+\-()\s]{7,20}$/)
    .messages({ "string.pattern.base": "phone must be a valid phone number" })
    .optional(),
  address: Joi.string().optional(),
  gender: Joi.string().valid("Male", "Female").optional(),
  status: Joi.string().valid("active", "not active").optional(),
  role: Joi.string().valid("admin", "user").optional(),
});

export const updateUserSchema = Joi.object({
  name: Joi.string().min(3).max(20).optional(),
  phone: Joi.string()
    .pattern(/^[0-9+\-()\s]{7,20}$/)
    .messages({ "string.pattern.base": "phone must be a valid phone number" })
    .optional(),
  address: Joi.string().optional(),
  gender: Joi.string().valid("Male", "Female").optional(),
  status: Joi.string().valid("active", "not active").optional(),
  role: Joi.string().valid("admin", "user").optional(),
});
