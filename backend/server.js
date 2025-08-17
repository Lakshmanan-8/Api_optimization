const express = require('express');
const Result = require('./models/Schema');
const router =  require('./routers/search');
const mongoose = require('mongoose');
const cors = require('cors');
const resultQueue  =require('./queues/resultQueue');
const redisClient = require('./redisClient');
require('dotenv').config();
const app = express();
const port = process.env.port || 2225
 app.use(cors());

mongoose.connect(process.env.mongouri).then(()=>{
    console.log('DB Connected')
}).catch((err)=>console.log("Connection Error",err));
 app.use(express.json());

 app.use('/portal',router);
 

 app.listen(port,()=>{
        console.log(`Server is Running is a Port ${port}`);
 })
