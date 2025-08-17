const mongoose = require('mongoose');

const resultschema = new mongoose.Schema({
    RollNumber :{
        type:Number,
        required: true,
        unique:true
    },
    Name:{
        type:String,
        required:true

    },
    Marks:{
        Math : Number,
        Science : Number,
        English : Number
    },
    Total:Number


});
module.exports = mongoose.model('Result',resultschema);
