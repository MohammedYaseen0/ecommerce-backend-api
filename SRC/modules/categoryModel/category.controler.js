import slugify from "slugify"
import categoryModel from "../../../DB/models/category.js"
import userModel from "../../../DB/models/userModel.js"

export const createCat = async (req, res) => {

    const { name } = req.body

    req.body.slug = slugify(name)
    req.body.createdBy = req.id
    req.body.updatedBy = req.id

    const cat = await categoryModel.create(req.body)

    return res.status(200).json({ message: "success", cat })


}


export const getCat = async (req, res, next) => {

    const cats = await categoryModel.find()

    return res.status(200).json({ message: "success", cats })


}



export const getActiveCat = async (req, res, next) => {

    const cats = await categoryModel.find({ status: "active" })
    return res.status(200).json({ message: "success" })

}



export const deleteCat = async (req, res, next) => {

    const { id } = req.params

    const cat = await categoryModel.findByIdAndDelete(id)

    if (!cat) {
        return res.status(404).json({ message: "cat is not founded" })
    }

    return res.status(200).json({ message: "success" })


}



export const updatedCat = async (req, res, next) => {

    const { id } = req.params
    const { name } = req.body
    const { UserId } = req.id
    const cat = await categoryModel.findById(id)

    if (!cat) {
        return res.status(404).json({ message: "cat not found" })
    }

    cat.name = name
    cat.slug = slugify(name)
    cat.updatedBy = UserId
    cat.status = req.body.status

    await cat.save()

    return res.status(200).json({ message: "success" })



}

export const getDetails= async (req,res,next)=>{

    const { id } = req.params
    const cat = await categoryModel.findById(id)

    if (!cat) {
        return res.status(404).json({ message: "cat not found" })
    }

    return res.status(200).json({message:"success"})

}