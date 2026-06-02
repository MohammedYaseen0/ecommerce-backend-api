import { Router } from "express";
import { getUsers } from "./user.controler.js";
import uploadFile, { customValidation } from "../../utilis/multer.js";

const router=Router()

router.get('/',getUsers)

//router.put('/uploadImage',auth(['admin']),uploadFile(customValidation.Image))

export default router

