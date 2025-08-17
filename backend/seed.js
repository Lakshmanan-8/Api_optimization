require('dotenv').config();
const mongoose = require('mongoose');
const Result = require('./models/Schema');

const mongouri = process.env.mongouri;


function genrandommarks()
{
    return {
        Math : Math.floor(Math.random()*61)+40,
        Science : Math.floor(Math.random()*61)+40,
        English : Math.floor(Math.random()*61)+40,
    };
}

function pad(num)
{
    return num.toString().padStart(3,0);
}

const genrateresult  =(count)=>{
    const result=[];
    const prefix = '71762205';

    for(let i =1;i<=count;i++)
    {
        const rollnumber = prefix + pad(i);
        result.push({
            RollNumber: rollnumber,
            Name : `Student${i}`,
            Marks : genrandommarks(),
        });
    }
    return result;
};
const sample = genrateresult(1000);

mongoose.connect(mongouri).then(async()=>{
    console.log('Connected to DB , Seeding Data....')

    await Result.deleteMany({});
    await Result.insertMany(sample);

    console.log('1000 students result seeded successfully');
    mongoose.disconnect();

}).catch(err=>{
    console.error('DB Connection error : ',err);
});
