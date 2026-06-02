import connectDB from "../DB/connection.js"
import userRouter from "./modules/userModule/user.router.js"
import authRouter from "./modules/auth/auth.router.js"
import categoryRouter from "./modules/categoryModel/category.router.js"
import productsRouter from "./modules/productModel/product.router.js"
import couponRouter from "./modules/coupon/coupon.router.js"
import cartRouter from "./modules/cart/cart.router.js"
import orderRouter from "./order/order.router.js"
const initApp=(app,express)=>{

    app.use(express.json())
    connectDB()



    app.get('/',(req,res)=>{
        return res.status(200).json({message:"success"})
    })


    app.use('/users',userRouter)
    app.use('/auth',authRouter)
    
    app.use('/categores',categoryRouter)
    app.use('/products',productsRouter)
    app.use('/coupons',couponRouter)
    app.use('/carts',cartRouter)
    app.use('/orders',orderRouter)
 

  




}

export default initApp



/*const initAppp=(app,express)=>{
app.use(expree.json())
connectDB()



app.get('/',(req,res)=>{

    return res.json({message:"success"})
})


}*/


const initiApp=(app,express)=>{

app.use(express.json())
connectDB();


app.use('/user',userRouter)
app.use('/auth')


    
}