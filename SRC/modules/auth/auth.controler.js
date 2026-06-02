import userModel from "../../../DB/models/userModel.js"
import bcrypt from "bcryptjs"
import sendEmail from "../../utilis/sendEmail.js"
import jwt from "jsonwebtoken"
import { customAlphabet, nanoid } from 'nanoid'



export const registar=async (req,res,next)=>{

    const {name,email,password}=req.body

    const user= await userModel.findOne({email:email})

    
    if(user){
        return res.status(400).json({message:"user is already added"})
    }
    

     const hashedPassword=await bcrypt.hash(password,parseInt(process.env.SALT))
     
    const newUser=await userModel.create({name,email,password:hashedPassword})
    const token= jwt.sign({email},process.env.TOKENSIG)
    const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Confirm Your Email</title>
      <style>
        body {
          font-family: 'Arial', sans-serif;
          background-color: #f4f4f4;
          margin: 0;
          padding: 0;
        }
        .container {
          max-width: 600px;
          margin: 30px auto;
          background: #ffffff;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        .header {
          background-color: #4CAF50;
          padding: 10px 0;
          text-align: center;
          color: white;
          border-radius: 8px 8px 0 0;
        }
        .content {
          padding: 20px;
          text-align: center;
        }
        .content h2 {
          color: #333;
        }
        .btn {
          display: inline-block;
          padding: 12px 24px;
          margin-top: 20px;
          font-size: 16px;
          color: white;
          background-color: #4CAF50;
          text-decoration: none;
          border-radius: 5px;
        }
        .footer {
          text-align: center;
          font-size: 12px;
          color: #999;
          margin-top: 30px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Email Confirmation</h1>
        </div>
        <div class="content">
          <h2>Hello 👋 ${name}</h2>               
          <p>Thank you for registering. Please click the button below to confirm your email address:</p>
          <a href="http://localhost:3000/auth/confirmEmail/${token}" class="btn">Confirm Email</a>
          <p style="margin-top: 20px;">If you did not sign up for this account, you can ignore this email.</p>
        </div>
        <div class="footer">
          &copy; 2025 Your Company. All rights reserved.
        </div>
      </div>
    </body>
    </html>
    `;

    sendEmail(email,"confirm email",html)
    
     


    return res.status(200).json({message:"success",newUser})



}


export const confirmEmail=async(req,res,next)=>{

    const {token}=req.params
    
    const decoded=jwt.verify(token,process.env.TOKENSIG)
    const user=await userModel.findOneAndUpdate({email:decoded.email},{confirmEmail:true})
        
    return res.json({message:"success"})


}





export const login= async (req,res,next)=>{

const {email,password}=req.body

const user=await userModel.findOne({email})

if(!user){
    return res.status(400).json({message:"invalid data"})
}

if(!user.confirmEmail){
    return res.status(400).json({message:"plz confirm your email"})
}

if(user.status=="not active"){
    return res.status(400).json({message:"your account is blocked"})
}

const match= await bcrypt.compare(password,user.password)

if(match==false){
    
    return res.status(400).json({message:"invalid data"})
}

const token= jwt.sign({id:user._id,name:user.name,role:user.role},process.env.TOKENSIG)

return res.status(200).json({message:"success",token})


}





export const sentCode=async (req,res,next)=>{

const {email}=req.body

const code1 = customAlphabet('1234567890abcdefABCDEF', 4)

const code=code1()


const user=await userModel.findOneAndUpdate({email},{sentCode:code})


const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Password Reset Code</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #f4f4f7;
      font-family: Arial, sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100vh;
    }
    .email-container {
      background: #ffffff;
      padding: 40px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      max-width: 500px;
      width: 100%;
      text-align: center;
    }
    h1 {
      margin-bottom: 24px;
      font-size: 24px;
      color: #333333;
    }
    p {
      font-size: 16px;
      color: #555555;
      line-height: 1.5;
    }
    .code-box {
      margin: 24px auto;
      padding: 16px 0;
      width: 60%;
      background: #f0f0f0;
      border-radius: 6px;
      font-size: 20px;
      letter-spacing: 4px;
      font-weight: bold;
      color: #222222;
    }
    .note {
      margin-top: 32px;
      font-size: 14px;
      color: #888888;
    }
  </style>
</head>
<body>
  <div class="email-container">
    <h1>Password Reset</h1>
    <p>This is your confirmation code to reset your password:</p>
    <div class="code-box">${code}</div>
    <p class="note">If you didn’t request this, you can safely ignore this email.</p>
  </div>
</body>
</html>
`


sendEmail(email,"RESET PASSWORD",html)
return res.json({message:"success"})



}

export const resetPassword=async (req,res,next)=>{

const {email,code,newPassword}=req.body

const user=await userModel.findOne({email})

if(!user){
    return res.status(404).json({message:`email:${email} is not registerd `})
}

if(code!=user.sentCode){
return res.status(400).json({message:"code is invalid"})
}

const hashedPassword=bcrypt.hashSync(newPassword,parseInt(process.env.SALT))

user.password=hashedPassword
user.sentCode='null'
await user.save()

return res.status(200).json({message:"success,password has been changed"})



}







