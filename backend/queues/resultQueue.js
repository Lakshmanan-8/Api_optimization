const queue = require('bull');
const redisclient = require('../redisClient');
const Result = require('../models/Schema');
const { json } = require('express');
//creation of queue
const resultQueue = new queue('result-queue',{
    redis :{port:6379,host:'127.0.0.1'}
});

//processing of queue
resultQueue.process(10,async(job)=>{
    const{roll} = job.data;


    //check redis cache first 
    const cache = await  redisclient.get(roll);
    if(cache)
    {
         console.log(`✅ Cache hit for roll: ${roll}`);
        return JSON.parse(cache);
    }


    //if not hit mongodb
    console.log(`🛑 Cache miss for roll: ${roll}, fetching from MongoDB`);
    const result = await Result.findOne({RollNumber:roll});
    if(!result)
    {
        throw new Error("Record Not Found");
    }

    await redisclient.setEx(roll,60,JSON.stringify(result));
    return result;
});

module.exports = resultQueue;
