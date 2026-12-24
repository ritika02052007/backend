require('dotenv').config()
const express = require('express')

const app = express()

const port = 3000

app.get('/',(req,res)=>{
    res.send("hello world")
})

app.get('/login',(req,res)=>{
    res.send("succesfully login")
})

app.get('/signup',(req,res)=>{
    res.send("<h1>signup</h1>")
})

app.listen(process.env.port,()=>{
    console.log(`server is listen at port ${port}`)
})