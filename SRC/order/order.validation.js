import Joi from "joi";

export const createOrderSchema = Joi.object({
  couponName: Joi.string().optional(),
  address: Joi.string().optional(),
  phoneNumber: Joi.string()
    .pattern(/^[0-9+\-()\s]{7,20}$/)
    .messages({ "string.pattern.base": "phoneNumber must be a valid phone number" })
    .optional(),
});
