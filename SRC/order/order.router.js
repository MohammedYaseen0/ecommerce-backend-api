import { Router } from "express";
import { auth } from "../middleware/auth.middleware.js";
import { createOrder } from "./order.controler.js";




const router=Router()



router.post('/',auth(['admin']),createOrder)

export default router