const mongoose = require("mongoose");
 

const userSchema = new mongoose.Schema({
    // username password email role
    username:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    fullName:{
        type:String,
        required:true
    },
    profession:{
        type:String,
        required:true
    }
})

userSchema.plugin(passportLocalMongoose);
const User = mongoose.model("User",userSchema);
module.exports = User;