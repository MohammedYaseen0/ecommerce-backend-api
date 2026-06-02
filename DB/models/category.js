import mongoose, { model, Schema, Types } from "mongoose";


const categoryScheam=new Schema({
name:{
    type:String,
    required:true,
    min:3,
    max:10
},slug:{
    type:String,
    required:true,
},status:{
    type:String,
    default:'active',
    enum:['active','not_active']
},image:{
    type:Object
},createdBy:{
    type:Types.ObjectId,
    ref:'User'
},updatedBy:{
    type:Types.ObjectId,
    ref:'User'
}



},{
    timestamps:true
})


const categoryModel= mongoose.models.category || model('Category',categoryScheam)

export default categoryModel