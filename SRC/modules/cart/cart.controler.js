import cartModel from "../../../DB/models/cart.js"


export const addToCart= async (req,res,next)=>{

    const {productId}=req.body
    let amount=0
    if(req.body.amount){
    amount=req.body.amount
    }
    
         
    const cart=await cartModel.findOne({userId:req.id})
    if(!cart){

       const newCart=await cartModel.create({userId:req.id,products:{productId},amount})
       return res.status(200).json({message:"success",newCart})

    }
     

     cart.products.push({productId,amount})
    await cart.save()
    return res.status(200).json({message:"ysesssssss"})





}