const mongoose=require('mongoose');
const express=require('express');
const cors=require('cors');
const dotenv=require('dotenv');

dotenv.config();

const app=express();
app.use(express.json());
app.use(cors());

const MONGO_URI = process.env.MONGO_URI||"mongodb://localhost:27017/smartstudentDB";
const PORT = process.env.PORT || 5000;

mongoose.connect(MONGO_URI)
.then(()=>{
    console.log("Connected to MongoDB successfully")
})
.catch(()=>{
    console.log("Error connecting to MongoDB")
})

app.listen(PORT,()=>{
    console.log("Server is listening at 5000")
})