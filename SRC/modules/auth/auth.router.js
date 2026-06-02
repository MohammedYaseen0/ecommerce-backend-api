import { Router } from "express";
import { registar,confirmEmail, login, sentCode, resetPassword } from "./auth.controler.js";
const router=Router()

router.post('/registar',registar)



router.get('/confirmEmail/:token',confirmEmail)



router.post('/login',login)

router.post('/login/sentCode',sentCode)

router.patch('/login/resetPassword',resetPassword)


export default router