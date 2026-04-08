const express=require('express')
const Router=express.Router()
const Contact=require('../models/Contact')


//Add contact api
Router.post('/add-contact',(req,res)=>{

    //console.log(req.body)
    // const newContact=new Contact({
    //     fullName:req.body.fullName,
    //     email:req.body.email,
    //     phone:req.body.phone,
    //     address:req.body.address,
    //     gender:req.body.gender
    // })
const newContact=new Contact(req.body)
newContact.save()
.then((result)=>{
    console.log('data saved')
    res.status(200).json({
        mag:'data saved'
    })
})
        .catch((err) => {
            console.log(err)
            res.status(500).json({
                error: "sonthing is worng"
            })
            
        })
})

//get all contact
Router.get('/all-contact',async(req,res)=>{
    try
    {
      const allContact=await Contact.find()
      res.status(200).json({
        contacts:allContact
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
Router.get('/contactById/:id',async(req,res)=>{
    try
    {
    //    console.log(req.params.id)
       const id =req.params.id
       const data=await Contact.findById(id).select("_id fullName email phone address")
       res.status(200).json({
        contact:data
       })
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({
            error:errr
        })
    }
})


Router.get('/gender/:g',async(req,res)=>{
    try
    {
        const contact=await Contact.find({gender:req.params.g})
        res.status(200).json({
            contact:contact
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


// delete api

Router.delete('/:id',async(req,res)=>{
    try
    {
      await Contact.deleteOne({_id:req.params.id})
      res.status(200).json({
        msg:"data deleted"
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



// delete many api
Router.delete('/bygender/:gender',async(req,res)=>{
    try
    {
      await Contact.deleteMany({gender:req.params.gender})
      res.status(200).json({
        mag:"all contact are delet fro gender"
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





module.exports=Router