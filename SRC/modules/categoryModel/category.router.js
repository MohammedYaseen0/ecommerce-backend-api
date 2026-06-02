import { Router } from "express";
import { createCat, deleteCat, getActiveCat, getCat, getDetails, updatedCat } from "./category.controler.js";
import { auth } from "../../middleware/auth.middleware.js";

const router=Router()


router.post('/',auth(['admin']),createCat)
router.get('/',auth(['admin']),getCat)
router.get('/active',auth(['user','admin']),getActiveCat)
router.get('/:id',getDetails)
router.delete('/:id',auth(['admin']),deleteCat)
router.put('/:id',auth(['admin']),updatedCat)

export default router