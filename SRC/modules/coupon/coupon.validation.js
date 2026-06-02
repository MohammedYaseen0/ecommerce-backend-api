import Joi from "joi";

export const createCouponSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  amount: Joi.number().min(0).max(100).required(),
  expireDate: Joi.date().iso().greater("now").required(),
});
