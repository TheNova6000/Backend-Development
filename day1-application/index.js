const express = require('express')
require('dotenv').config()
const app = express()


app.get("/",(req, res)=>{
    res.send("This is a Home page")
})

app.get('/login', (req,res)=>{
    res.send('<h1>Please login</h1>')
})

app.listen(process.env.PORT, ()=>{
    console.log(`Backend D1 Demo backend app is listening on port ${process.env.PORT}`)
    console.log(`link localhost:${process.env.PORT}`)
})