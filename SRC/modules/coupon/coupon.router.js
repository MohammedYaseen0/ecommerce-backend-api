import { Router } from "express";
import { createCoupon, getCoupons } from "./coupon.controler.js";
import { auth } from "../../middleware/auth.middleware.js";
const router=Router()

router.post('/',auth(['admin']),createCoupon)
router.get('/',auth(['admin']),getCoupons)

export default router