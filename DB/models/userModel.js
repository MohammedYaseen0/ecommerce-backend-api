import  mongoose, { model, Schema } from "mongoose";

const userSchema = new Schema({
    name: {
        type: String,
        required: true,
        min: 3,
        max: 20
    }, email: {
        type: String,
        required: true,
        unique: true
    }, password: {
        type: String,
        required: true,
        min: 4
    }, image: {
        type: Object
    }, phone: {
        type: String
    }, address: {
        type: String
    },
    confirmEmail: {
        type: Boolean,
        default: false
    },
    gender: {
        type: String,
        enum: ['Male', 'Female']
    },
    status: {
        type: String,
        default:'active',
        enum: ['active', 'not active']
    },
    role: {
        type: String,
        default:'user',
        enum: ['admin', 'user']
    },sentCode:{
        type:String,
        default:'null'

    }



}, { timestamps: true })

const userModel = mongoose.models.User || model('User', userSchema)

export default userModel








