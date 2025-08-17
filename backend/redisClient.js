const redis = require('redis');


const client = redis.createClient({url : 'redis://localhost:6379'});
client.on('error',(err)=>{
    console.log('Error occured in redis',err);
});

(async()=>{
    await client.connect();
    console.log('Redis is working!!');
})();//here this ()means IIFE (immediate invoke function expresiion)
module.exports = client;

