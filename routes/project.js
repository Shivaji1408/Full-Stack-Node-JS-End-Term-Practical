const express = require("express");
const router = express.Router();
const Project = require("../models/project.js");
const User = require("../models/user");


router.get('/projects', (req,res)=>{
    res.render('projects.ejs');
})

router.get('/projects/new', (req,res)=>{
    res.render('newProject.ejs');
})

router.post('/project', (req,res)=>{
    let {projectName, description, deadline, status, teamMembers} = req.body;
    await Project.create(projectName, description, deadline, status, teamMembers)
    res.redirect('projects')
})

router.get('/projects/:id',async (req,res)=>{
    let {id} = req.params;
    const project = await Project.findByID(id);
    res.render('project',{project});
})

router.get('/projects/:id/edit', (req,res)=>{
    res.render('editProject.ejs');
})

router.put('/projects/:id', (req,res)=>{
    res.redirect('project')
})

router.delete('/projects/:id', (req,res)=>{
    res.redirect('projects')
})

module.exports = router;