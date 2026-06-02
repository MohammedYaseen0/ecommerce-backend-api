import { Router } from "express";
import { auth } from "../../middleware/auth.middleware.js";
import uploadFile, { customValidation } from "../../utilis/multer.js";

import { createProduct, deleteProduct, getActive, getDetails, getproducts } from "./product.controler.js";

const router=Router()

router.post('/',auth(['admin']),uploadFile(customValidation.Image).fields([
    
    {name:'mainImg',maxCount:1},
    {name:'subImgs',maxCount:5}
]),createProduct)

router.get('/',auth(['admin']),getproducts)
router.get('/active',getActive)
router.get('/:id',getDetails)
router.delete('/:id',deleteProduct)
export default router