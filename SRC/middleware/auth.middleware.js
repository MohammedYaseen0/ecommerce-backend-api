import jwt, { decode } from "jsonwebtoken"
import userModel from "../../DB/models/userModel.js"
export const auth=  (Roles=[])=>{

return async (req,res,next)=>{

const {token}=req.headers

if(!token){
    return res.status(400).json({message:"token not founded"})
}

const decoded=jwt.verify(token,process.env.TOKENSIG)

const user= await userModel.findById(decoded.id)

if(!Roles.includes(user.role)){
    return res.status(400).json({message:"not authorized"})
}

req.id=decoded.id
next()

}


}