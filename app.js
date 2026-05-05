const express = require('express');
const app = express()
const methodOverride = require('method-override')

app.set('view engine','ejs')
app.use(express.urlencoded({extended:true}))



app.get('/',(req,res)=>{
    res.send("This is the home page")
})

const projectRoutes = require("./routes/project");
app.use(productRoutes);

const port = 5000;
app.listen(port, ()=>{
    console.log(`Server is running at ${port}`)
})