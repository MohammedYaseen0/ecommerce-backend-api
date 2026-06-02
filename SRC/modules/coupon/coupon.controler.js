import couponModel from "../../../DB/models/coupon.js"

export const createCoupon=async (req,res,next)=>{

if(await couponModel.findOne({name:req.body.name})){
    return res.status(409).json({message:"coupon all ready founded"})
}

req.body.expireDate=new Date(req.body.expireDate)
req.body.createdBy=req.id
req.body.updatedBy=req.id
const Coupon=await couponModel.create(req.body)

return res.status(206).json({message:"success",Coupon})
}


export const getCoupons=async(req,res,next)=>{


const coupons=await couponModel.find({})
return res.json({message:"success",coupons})

}