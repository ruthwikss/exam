const Post = require("../models/post.model");
exports.findpost = async(req,res)=>{
    let post = await Post.find()
    res.send(post);
};

exports.createpost = async(req,res)=>{
    await Post.create(req.body)
    res.send("created");
};

exports.updatepost = async(req,res)=>{
    await Post.findByIdAndUpdate(req.params,id,req.body)
    res.send("update");
};