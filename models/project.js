const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
    projectName:{type:String,required:true},
    description:{type:String,required:true},
    deadline:{type:String,required:true},
    status:{type:String,required:true},
    teamMembers:{type:Number,required:true},
})

const Project = mongoose.model("Project",projectSchema);

module.exports = Project;
 