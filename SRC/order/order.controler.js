
import cartModel from "../../DB/models/cart.js"
import couponModel from "../../DB/models/coupon.js"
import orderModel from "../../DB/models/order.js"
import producModel from "../../DB/models/product.js"
import userModel from "../../DB/models/userModel.js"

export const createOrder = async (req, res, next) => {

    const cart = await cartModel.findOne({ userId: req.id })
    const { couponName } = req.body

    if (!cart) {
        return res.status(404).json({ message: "cart not founded" })
    }
    if (couponName) {
        const coupon = await couponModel.findOne({ name: couponName })
        if (!coupon) {
            return res.status(404).json({ message: "coupon not founded" })
        }
        if (coupon.expireDate <= new Date()) {
            return res.status(400).json({ message: "coupon has been expired" })
        }
        if (coupon.usedBy.includes(req.id)) {
            return res.status(400).json({ message: "the coupon is already used" })
        }

        req.body.coupon = coupon
    }

    const finalProducts = []
    let subPrice = 0
    for (let product of cart.products) {
        const checkProduct = await producModel.findOne({
            _id: product.productId,
            stock: { $gte: product.amount }

        })

        if (!checkProduct) {
            return res.status(404).json({ message: "product quantity is not avaliable" })
        }

        product = product.toObject()
        product.productName = checkProduct.name
        product.unitPrice = checkProduct.priceAfterDiscount
        product.finalPrice = checkProduct.priceAfterDiscount * product.amount
        subPrice += product.finalPrice
        finalProducts.push(product)

    }

    const user = await userModel.findById(req.id)

    if (!req.body.address) {

        req.body.address = user.address
    }

    if (!req.body.phoneNumber) {
        req.body.phoneNumber = user.phone
    }

    const order = await orderModel.create({
        userId: req.id,
        products: finalProducts,
        couponName: couponName ?? ' ',
        finalPrice: subPrice - (subPrice*((req.body.coupon.amount || 0))/100),
        phoneNumber: req.body.phoneNumber,
        address: req.body.address,
    })

    for (let product of cart.products) {
        const prod = await producModel.findOneAndUpdate({ _id: product.productId }, {
            $inc: {
                stock: -product.amount
            }
        })

    }

    if(req.body.coupon){
        const coup=await couponModel.findByIdAndUpdate({_id:req.body.coupon._id},{
            $addToSet:{
                usedBy:req.id
            }
        })
    }


    const cart_2=await cartModel.findOneAndUpdate({userId:req.id},{
        products:[]
    })


    return res.status(200).json({ message: "succesd", order })

}