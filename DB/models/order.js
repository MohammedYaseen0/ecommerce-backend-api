import mongoose, { Schema, Types,model } from "mongoose";



const orderSchema=new Schema({

userId:{
    type:Types.ObjectId,
    ref:'User',
    required:true
},products:[{

   productName:{
    type:String,
    required:true
   },productId:{
    type:Types.ObjectId,
    ref:'Product',
    required:true,
   },amount:{
      type:Number,
      default:1,
      required:true,
   },unitPrice:{
    type:Number,
    required:true,
   },finalPrice:{
    type:Number,
    required:true,
   },


}],coupnName:{
    type:String
},finalPrice:{
    type:Number,
    required:true
},paymenType:{
    type:String,
    default:'cash',
    enum:['cash','card']
},status:{
    type:String,
    default:'pending',
    enum:['pending','canceled','confirmed','onWay','deliverd']
},phoneNumber:{
    type:String,
    required:true
},address:{
type:String,
required:true
},note:String,
rejectedReson:String,
updatedBy:{
    type:Types.ObjectId,
    ref:'User'
}


})

const orderModel=mongoose.models.Order || model('Order',orderSchema)


export default orderModel