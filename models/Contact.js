// const mongoose=require('mongoose')
// const contactSchema=new mongoose.Schema({
//     fullName:String,
//     email:String,
//     phone:String,
//     address:String,
//     gender:String,
//     userId:String,
//     imageId:String,
//     imageUrl:String
// })


// module.exports=mongoose.model('contact',contactSchema)


const mongoose = require('mongoose')

const contactSchema = new mongoose.Schema({
    fullName:{type:String,required:true},
    email:{type:String,required:true},
    phone:{type:String,required:true},
    address:{type:String,required:true},
    gender:{type:String,required:true},
    userId:{type:mongoose.Schema.Types.ObjectId,required:true,ref:'user'},
    imageUrl:{type:String,required:true},
    imageId:{type:String,required:true}
},{timestamps:true})

module.exports = mongoose.model('contact',contactSchema)