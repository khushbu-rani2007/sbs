const express=require('express')
const app=express()
const userRoute=require('./Routes/user')
const contactRouter=require('./Routes/contact')
const mongoose=require('mongoose')
const bodyParser = require('body-parser')

// mongoose.connect('mongodb+srv://khushbu:kr123456@sbs.qxf0idk.mongodb.net/?appName=sbs')
// .then(()=>{
//     console.log('conected with database')
// })
// .catch(err=>{
//     console.log('something is wrong')
//     console.log(err)
// })
const connectWithDatabase=async()=>{
    try
    {
        await mongoose.connect('mongodb+srv://khushbu:kr123456@sbs.qxf0idk.mongodb.net/?appName=sbs')
        console.log('connect with database')
    }
    catch(err)
    {
        console.log('something is wrong')
        console.log(err)
    }
}
connectWithDatabase()
app.use(bodyParser.urlencoded())
app.use(bodyParser.json())
app.use('/user',userRoute)
app.use('/contact',contactRouter)


// app.get('/student',(req,res)=>{
//     // console.log("student ka get request aaya hai")
//     res.status(200).json({
//        student: [
//   { id: 1, name: "Rahul Kumar", admNo: "ADM001" },
//   { id: 2, name: "Priya Sharma", admNo: "ADM002" },
//   { id: 3, name: "Amit Singh", admNo: "ADM003" },
//   { id: 4, name: "Neha Verma", admNo: "ADM004" },
//   { id: 5, name: "Rohit Yadav", admNo: "ADM005" },
//   { id: 6, name: "Sneha Gupta", admNo: "ADM006" },
//   { id: 7, name: "Vikas Mishra", admNo: "ADM007" }
// ]
//     })

// })

module.exports=app