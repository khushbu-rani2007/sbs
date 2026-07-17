require('dotenv').config();
const dns = require('dns');
if (dns.getServers().includes('127.0.0.1') || dns.getServers().includes('::1') || dns.getServers().length === 0) {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
}
const express=require('express')
const cors = require("cors");

const app=express()
const userRoute=require('./Routes/user')
const contactRouter=require('./Routes/contact')
const mongoose=require('mongoose')
const bodyParser = require('body-parser')
const fileUpload=require('express-fileupload')

// mongoose.connect('')
// .then(()=>{bs
//     console.log('conected with database')
// })
// .catch(err=>{
//     console.log('something is wrong')
//     console.log(err)
// })
const connectWithDatabase=async()=>{
    try
    {
        await mongoose.connect(process.env.MONGODB_URL)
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
app.use(fileUpload({
    useTempFiles : true,
    tempFileDir : '/tmp/'
}));

app.use(cors());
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