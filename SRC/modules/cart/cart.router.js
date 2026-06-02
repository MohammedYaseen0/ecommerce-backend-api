import { Router } from "express";
import { auth } from "../../middleware/auth.middleware.js";
import { addToCart } from "./cart.controler.js";
const router=Router()

router.post('/',auth(['admin']),addToCart)

export default router