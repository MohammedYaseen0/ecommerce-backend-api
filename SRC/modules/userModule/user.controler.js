import userModel from "../../../DB/models/userModel.js"

export const getUsers=async (req,res,next)=>{

    const users=await userModel.find()
    return res.status(200).json({message:"success",users})
}





