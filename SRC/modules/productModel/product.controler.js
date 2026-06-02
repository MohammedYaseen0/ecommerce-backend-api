import slugify from "slugify"
import cloudinary from "../../utilis/cloudinary.js"
import producModel from "../../../DB/models/product.js"
import categoryModel from "../../../DB/models/category.js"

export const createProduct= async(req,res,next)=>{


    const {name,categoryId,price,deiscuont}=req.body

    const checkCategory= await categoryModel.findById(categoryId);

    if(!checkCategory){
        return res.status(404).json({message:"category not founded"})
    }
    
    const {secure_url,puplic_id}=await cloudinary.uploader.upload(req.files.mainImg[0].path)
    req.body.mainImg={secure_url,puplic_id}
    req.body.subImgs=[]
    if(req.files.subImgs){
        for(const file of req.files.subImgs){

            const {secure_url,puplic_id}=await cloudinary.uploader.upload(file.path)
            req.body.subImgs.push({secure_url,puplic_id})
    
         }
    }
    
    

      
    req.body.priceAfterDiscount=price-(price*(deiscuont || 0)/100)

    req.body.slug=slugify(name)
    req.body.updatedBy=req.id
    req.body.createdBy=req.id
    const product=await producModel.create(req.body)


    return res.status(200).json({message:"successgfgfg",product})

   

}

export const getproducts=async (req,res,next)=>{

const products=await producModel.find({}).select('name mainImge price deiscuont')

return res.status(200).json({products})


}

export const getActive=async (req,res,next)=>{

    const products=await producModel.find({status:"active"}).select('name mainImge price deiscuont')
    return res.status(200).json({products})

}

export const getDetails=async (req,res,next)=>{

const {id}=req.params
const products=await producModel.findById(id)
return res.status(200).json({message:"success",products})

}


export const deleteProduct=async(req,res,next)=>{

const {id}=req.params
const product=await producModel.findByIdAndDelete(id)
if(!product){
    return res.status(400).json({message:"not founded"})
}
 
await cloudinary.uploader.destroy(product.mainImg.puplic_id)
return res.status(200).json({message:"success"})

}