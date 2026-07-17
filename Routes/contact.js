// require('dotenv').config()
// const express=require('express')
// const Router=express.Router()
// const Contact=require('../models/Contact')
// const jwt=require('jsonwebtoken')
// const cloudinary=require('cloudinary').v2

// cloudinary.config({
//     cloud_name:process.env.CLOUD_NAME,
//     api_key:process.env.API_KEY,
//     api_secret:process.env.API_SEC
    
// })

// //Add contact api
// // Router.post('/add-contact',async(req,res)=>{
//     // try
//     // {

//     // }

//     //console.log(req.body)
// //     const newContact=new Contact({
// //         fullName:req.body.fullName,
// //         email:req.body.email,
// //         phone:req.body.phone,
// //         address:req.body.address,
// //         gender:req.body.gender
// //     })
// // // const newContact=new Contact(req.body)
// // newContact.save()
// // .then((result)=>{
// //     console.log('data saved')
// //     res.status(200).json({
// //         mag:'data saved'
// //     })
// // })
// //         .catch((err) => {
// //             console.log(err)
// //             res.status(500).json({
// //                 error: "sonthing is worng"
// //             })
            
// //         })
// // })


// Router.post('/add-contact',async(req,res)=>{
//     try{
//         console.log(req)
//         // console.log(req.headers.authorization.split(" ")[1])
//         const token=req.headers.authorization.split(" ")[1]
//         const tokenData=await jwt.verify(token,process.env.SEC_KEY)

//         // console.log(tokenData)
//         const uploadedResult= await cloudinary.uploader.upload( req.files.photo.tempFilePath)
//         console.log(uploadedResult)

//       const newContact=new Contact({
//         fullName:req.body.fullName,
//          email:req.body.email,
//         phone:req.body.phone,
//         address:req.body.address,
//         gender:req.body.gender,
//         userId:tokenData.userId,
//         imageId: uploadedResult.public_id,
//         imageUrl:uploadedResult.secure_url
//        })
//        const newData=await newContact.save()
//        res.status(200).json({
//         result:newData
//        })

//     }
//     catch(err)
//     {
//         console.log(err)
//         res.status(500).json({
//             error:err
//         })
//     }
// })

// //get all contact
// Router.get('/all-contact',async(req,res)=>{
//     try
//     {
//         // console.log(req.headers.authorization.split("")[1])
//         const token=req.headers.authorization.split(" ")[1]
//         const tokenData=await jwt.verify(token,process.env.SEC_KEY)
//       const allContact=await Contact.find({userId:tokenData.userId}).select("_id fullName email phone adress gender userId imageId imageUrl")
//       res.status(200).json({
//         contacts:allContact
//       })
//     }
//     catch(err)
//     {
//         console.log(err)
//         res.status(500).json({
//             error:err
//         })
//     }
// })





// // get contact by id
// Router.get('/contactById/:id',async(req,res)=>{
//     try
//     {
//     //    console.log(req.params.id)
//        const token=req.headers.authorization.split(" ")[1]
//        const tokenData=await jwt.verify(token,process.env.SEC_KEY)
//        const id =req.params.id
//        Contact.findById(id).select("_id fullName email phone address gender userId")
//     // const data=await Contact.findById(id).select("_id fullName email phone address")
//        const data=await Contact.find({_id:req.params.id,userId:tokenData.userId})
//         return res.status(200).json({
//         contact:data.length>0?data[0]:{}
//        })
//     }
//     catch(err)
//     {
//         console.log(err)
//         res.status(500).json({
//             error:errr
//         })
//     }
// })


// Router.get('/gender/:g',async(req,res)=>{
//     try
//     {
//         const token=req.headers.authorization.split(" ")[1]
//        const tokenData=await jwt.verify(token,process.env.SEC_KEY)
//         const contact=await Contact.find({gender:req.params.g,userId:tokenData.userId})
//         res.status(200).json({
//             contact:contact
//         })

//     }
//     catch(err)
//     {
//         console.log(err)
//         res.status(500).json({
//             error:err
//         })
//     }

// })


// // delete api

// Router.delete('/:id',async(req,res)=>{
//     try
//     {
//         const token=req.headers.authorization.split(" ")[1]
//        const tokenData=await jwt.verify(token,process.env.SEC_KEY)
//        const contact =await contact.findById(req.params.id)
//        if(contact.userId !=tokenData.userId)
//        {
//         return res.status(500).json({
//             error:'invalid user'
//         })
//        }
//        await cloudinary.uploader.destroy(contact.imageId)

//       await Contact.deleteOne({_id:req.params.id,userId:tokenData.userId})
//       res.status(200).json({
//         msg:"data deleted"
//       })
      
//     }
//     catch(err)
//     {
//         console.log(err)
//         res.status(500).json({
//             error:err

//         })
        
//     }
// })



// // delete many api
// Router.delete('/bygender/:gender',async(req,res)=>{
//     try
//     {
//         const token=req.headers.authorization.split(" ")[1]
//        const tokenData=await jwt.verify(token,process.env.SEC_KEY)
//       await Contact.deleteMany({gender:req.params.gender,userId:tokenData.userId})
//       res.status(200).json({
//         mag:"all contact are delet fro gender"
//       })

//     }
//     catch(err)
//     {
//         console.log(err)
//         res.status(500).json({
//             error:err
//         })
//     }
// })


// // update api
// Router.put('/updated/:id',async(req,res)=>{
//   try
//   {
    
//     console.log(req.body)
//     const token=req.headers.authorization.split(" ")[1]
//     const tokenData=await jwt.verify(token,process.env.SEC_KEY) 
//     const contactData=await Contact.findById(req.params.id)
//     if(contactData.userId!=tokenData.userId){
//         return res.status(500).json({
//             msg:'you dont have permission to update this data'
//         })
//     }
//     // console.log(contactData)
//     const newData={
//         fullName:req.body.fullName,
//         email:req.body.email,
//         phone:req.body.phone,
//         adress:req.body.address,
//         gender:req.body.gender,
//         userId:req.body.userId
//     }
//     if(req.files){
//         // delete old pic and uplod new pic
//         await cloudinary.uploader.destroy(contactData.imageId)
//         const newImage =await cloudinary.uploader.upload(req.files.photo.tempFilePath)
//         newData['imageId']=newImage.public_id
//         newData['imageUrl']=newImage.secure_url
//     }
//     else{
//         //  set old pic 
//         newData['imageId']=contactData.imageId
//         newData['imageUrl']=contactData.imageUrl
//     }
  
//      const updatedContact=await Contact.findByIdAndUpdate(req.params.id,newData,{new:true})
//     res.status(200).json({
//         mag:"contact updeted ",
//         result:updatedContact

//     })
//   }
//   catch(err)
//   {
//     console.log(err)
//     res.status(500).json({
//       error:err
//     })
//   }
// })

// // count all contact 

// Router.get('/count',async(req,res)=>{
//     try
//     {
//     const token=req.headers.authorization.split(" ")[1]
//     const tokenData=await jwt.verify(token,process.env.SEC_KEY) 
//     const data=await Contact.countDocuments({userId:tokenData.userId})
//     res.status(200).json({
//         count:data
//     })
//     }
//     catch(err)
//     {
//         console.log(err)
//         res.status(500).json({
//             error:err
//         })
//     }
// })






// module.exports=Router



require('dotenv').config();
const express = require('express')
const Router = express.Router()
const Contact = require('../models/Contact')
const checkAuth = require('../middleware/checkAuth')
const jwt = require('jsonwebtoken')
const cloudinary = require('cloudinary').v2


cloudinary.config({
    CLOUD_NAME:process.env.CLOUD_NAME,
    API_KEY:process.env.API_KEY,
    API_SEC:process.env.API_SECRET
})

// add contact
Router.post('/add-contact',checkAuth,async(req,res)=>{
    try
    {
        // console.log(req.files.image)
        const token = req.headers.authorization.split(" ")[1]
        const user = await jwt.verify(token,process.env.SECRET_KEY)
        // console.log(user)
        // console.log(user._id)
        const file = req.files.image
        const uploadedImage = await cloudinary.uploader.upload(file.tempFilePath)
        console.log(uploadedImage)

        const newContact = new Contact({
        fullName:req.body.fullName,
        email:req.body.email,
        phone:req.body.phone,
        address:req.body.address,
        gender:req.body.gender,
        userId:user._id,
        imageUrl:uploadedImage.secure_url,
        imageId:uploadedImage.public_id
       })

       const result = await newContact.save()
       res.status(200).json({
        newContact:result
       })
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({
            error:err
        })
    }
})

// get all contact
Router.get('/all-contact',checkAuth,async(req,res)=>{
   try{
    const page = parseInt(req.query.page)
    const limit = parseInt(req.query.limit)
    const skip = (page-1)*limit

    const token = req.headers.authorization.split(" ")[1]
    const user = await jwt.verify(token,process.env.SECRET_KEY)
    // console.log(user)
    console.log(user._id)

    const data = await Contact.find({userId:user._id}).populate("userId","fullName email phone")
    .select('_id fullName email address email phone gender userId imageUrl imageId')
    .skip(skip).limit(limit)
    res.status(200).json({
        contactList:data
    })
   }
   catch(err)
   {
    console.log(err)
    res.status(500).json({
        error:err
    })
   }
})

// get contact by id
Router.get('/contactbyid/:id',checkAuth,async(req,res)=>{
    try{
        const data = await Contact.findById(req.params.id).select('_id fullName email phone address gender userId imageUrl imageId')
        
        const token = req.headers.authorization.split(" ")[1]
        const user = await jwt.verify(token, process.env.SECRET_KEY)
        // console.log(user)
        console.log(user._id)
        if(data.userId != user._id)
        {
            return res.status(500).json({
                error:'invalid user'
            })
        }

        res.status(200).json({
            contact: data
        })
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({
            error:err
        })
    }
})

// get contact by gender
Router.get('/byGender/:gender',checkAuth,async(req,res)=>{
    try
    {        
        const token = req.headers.authorization.split(" ")[1]
        const user = await jwt.verify(token, process.env.SECRET_KEY)
        // console.log(user)
        console.log(user._id)

       const data =  await Contact.find({gender:req.params.gender,userId:user._id})
       res.status(200).json({
        contact:data
       })
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({
            error:err
        })
    }

})

// delete data by id
Router.delete('/:id',checkAuth,async(req,res)=>{
    try
    {
        const data = await Contact.findById(req.params.id);
        
        const token = req.headers.authorization.split(" ")[1]
        const user = await jwt.verify(token, process.env.SECRET_KEY)
        // console.log(user)
        // console.log(user._id)
        if(data.userId != user._id)
        {
            return res.status(500).json({
                error:'invalid user'
            })
        }
        await cloudinary.uploader.destroy(data.imageId)
        await Contact.deleteOne({_id:req.params.id})
        res.status(200).json({
            message:'data deleted'
        })
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({
            error:err
        })
    }
})

// delete contact by gender
Router.delete('/deleteByGender/:gender',checkAuth,async(req,res)=>{
    try
    {
        const token = req.headers.authorization.split(" ")[1]
        const user = await jwt.verify(token, process.env.SECRET_KEY)

        await Contact.deleteMany({gender:req.params.gender,userId:user._id})
        res.status(200).json({
            message:'data deleted'
        })
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({
            error:err
        })
    }
})

// update api
Router.put('/:id',checkAuth,async(req,res)=>{
    try
    {
        const data = await Contact.findById(req.params.id);
        
        const token = req.headers.authorization.split(" ")[1]
        const user = await jwt.verify(token, process.env.SECRET_KEY)
        // console.log(user)
        // console.log(user._id)
        if(data.userId != user._id)
        {
            return res.status(500).json({
                error:'invalid user'
            })
        } 

        const updatedData = {
            fullName: req.body.fullName,
            email: req.body.email,
            phone: req.body.phone,
            address: req.body.address,
            gender: req.body.gender,
            userId:data.userId
        }

        if(req.files)
        {
            await cloudinary.uploader.destroy(data.imageId)
            const file = req.files.image
            const result = await cloudinary.uploader.upload(file.tempFilePath)
            updatedData.imageUrl = result.secure_url
            updatedData.imageId = result.public_id
        }
        else
        {
            updatedData.imageUrl = data.imageUrl
            updatedData.imageId = data.imageId

        }

        const result = await Contact.findByIdAndUpdate(req.params.id,updatedData,{new:true})
        res.status(200).json({
            updatedData : result
        })


       
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({
            error:err
        })
    }
})

// count total contact

Router.get('/count',checkAuth,async(req,res)=>{
    try
    {
        const data = await Contact.findById(req.params.id);
        
        const token = req.headers.authorization.split(" ")[1]
        const user = await jwt.verify(token, process.env.SECRET_KEY)

        const total = await Contact.countDocuments({userId:user._id})

        res.status(200).json({
            total:total
        })
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({
            error:err
        })
    }
})











module.exports = Router