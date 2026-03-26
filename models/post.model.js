const mongoose = require('mongoose');
const postSchema = new mongoose.Schema({
    author:{
        type:String,
        index:true
    },
});
module.exports= mongoose.model("user",postSchema);