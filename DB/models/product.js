
import mongoose, { model, Schema, Types } from "mongoose";


const productSchema=new Schema({
name:{
    type:String,
    required:true,
    unique:true,
    trim:true,
    min:3,
    max:10
},discription:{
    type:String,
    required:true
},stock:{
    type:Number,
    default:1
},price:{
    type:Number,
    required:true
},deiscuont:{
    type:Number,
    default:0
},priceAfterDiscount:{
    type:Number,
    required:true
},slug:{
    type:String,
    required:true,
},status:{
    type:String,
    default:'active',
    enum:['active','not_active']
},mainImg:{
    type:Object,
    required:true
},subImgs:[{
type:Object,

}

],colors:[String

],sizes:{
    type:String,
    enum:['small','medium','large']
},categoryId:{
    type:Types.ObjectId,
    ref:'User'
},createdBy:{
    type:Types.ObjectId,
    ref:'User'
},updatedBy:{
    type:Types.ObjectId,
    ref:'Category'
}



},{
    timestamps:true
})


const producModel= mongoose.models.Product || model('Product',productSchema)

export default producModel