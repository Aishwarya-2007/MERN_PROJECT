//build a server
//using express build a server
const express=require("express");
//const { title } = require("process");
const app=express();
const {rateLimit}=require('express-rate-limit')
//s1 to connect mongodb
const mongoose=require("mongoose")
const jwt=require("jsonwebtoken")
const bcrypt=require("bcrypt")
const cors = require("cors");
const { JsonWebTokenError } = require("jsonwebtoken");
const dotenv=require("dotenv")
dotenv.config()
const port=process.env.PORT
let secretkey=process.env.SECRETKEY
app.use(cors());
const helmet=require("helmet")
app.use(helmet());
const sendRegister=require("./gmaildemo")
 
//from npmjs.com website documentation

const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 minutes
	limit: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
	standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
	ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
	// store: ... , // Redis, Memcached, etc. See below.
})
app.use(limiter)
//s2 to connect mongodb with backend
app.use(express.json())
async function connection(){
    await mongoose.connect(process.env.MONGODB_URL)
}
//s3 to connect mongodb=create a schema // no need to create id ,bcoz mongodb creates id itself
let productschema=new mongoose.Schema({title:{
    type:String,
    required:true
},price:{
    type:Number,
    required:true
},img:{
    type:String,      //we are passing img as url ...so string datatype 
    required:true
}})


//s4 to connect mongodb=create a model
let finalproducts=mongoose.model('products',productschema) //table will create based on the gn schema
//----------------------------------------------------USER MODEL-----------------------------------------------------------
const userschema=new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true
    },email:{
        type:String,
        required:true
    },password:{
        type:String,
        required:true
    }
})
 let usermodel=mongoose.model('users',userschema)
 
app.get('/product', async (req, res) => {
  try {
    const products = await finalproducts.find()
    res.json(products)
  } catch (error) {
    res.status(500).json({ msg: error.message })
  }
})


//api 1.2-registration details
//-----------signup------------
app.post('/signup',async(req,res)=>{
    try{
        const  {username,email,password}=req.body
        let isuser=await usermodel.findOne({username})
        if(isuser) return res.json({
            msg:"user already exists"
        })
        let hashedpassword = await bcrypt.hash(password,10)
        await usermodel.create({username,email,password:hashedpassword})
        res.json({
            msg:"Registration successful"
        })
        
    }catch(error){
        res.json({
            msg:error.message
        })
    } 
})
//---------------------------signup-----------
app.post('/signin',async(req,res)=>{
const{username,password}=req.body
let userdetails=await usermodel.findOne({username})
if(!userdetails)return res.json({
    msg:"user not found"
})
//--------to check username-------//
//if(userdetails.username===username) return res.json({msg:"enter the password"})
   let checkpassword= await bcrypt.compare(password,userdetails.password)//.compare internally compare hashpassword with the password
   if(!checkpassword) return res.json({msg:"username or password is wrong"})
   //token generation
   let payload={username:username}
   let token=await jwt.sign(payload,secretkey,{expiresIn:"1hr"})
    res.json({
    msg:"login successfull",
    token
   })
})

//-----------------------------API----------------------------------------


//db in memory ab
/*
let products=[{
    id:1,title:"premium bag", 
    pricee:"2000",
    img:"https://res.cloudinary.com/dhdepk5ib/image/upload/v1757696461/samples/ecommerce/leather-bag-gray.jpg"

},{id:2,
    title:"chair",
    price:"10000",
    img:"https://res.cloudinary.com/dhdepk5ib/image/upload/v1757696469/samples/chair-and-coffee-table.jpg"
},{
    id:3,
    title:"watch",
    price:"30000",
    img:"https://res.cloudinary.com/dhdepk5ib/image/upload/v1757696459/samples/ecommerce/analog-classic.jpg"

}]
    */




//route-> the name after the baseurl is known as route 
// if we don't have the route 404 error->route not found
/*
app.get('/products',(req,res)=>{
    res.json({
        products
    })
})

//app.post()
app.post('/submitproducts',(req,res)=>{
    let {id,title,price,img}=req.body
    let newproduct={id,title,price,img}
    products.push(newproduct)
    res.json({
        msg:"Product is added successfully "
    })
})
    

app.post('/submitproducts',async (req,res)=>{
    try{
        const{title,price,img}=req.body
        let newproduct={title,price,img}
        await finalproducts.create(newproduct)
        res.status(201).json({
            msg:"Products are added successfully"
        })
    }catch(error){
        res.json({
            msg:error.message
        })

    }
})
    */


async function hashing(){
    let userpassword="Rohan123"
    let newpassword=await bcrypt.hash(userpassword,10)
    console.log(newpassword)
}
//app.put()
//app.delete()

app.listen(port,async()=>{
    console.log(`the server os running on ${port}`)
    connection();
    console.log("db is connected")
    let data=await finalproducts.find() 
    await finalproducts.create([
{
    title:"premium bag", 
    price:"2000",
    img:"https://res.cloudinary.com/dhdepk5ib/image/upload/v1757696461/samples/ecommerce/leather-bag-gray.jpg"

}
   ] )
   hashing();
})
