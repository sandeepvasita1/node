const express=require("express")
const app=express()


app.get("/",(req,res)=>
{
    res.sendFile(__dirname+"/home.html")
})

app.get("/service",(req,res)=>
{
    res.sendFile(__dirname+"/service.html")
})


app.get("/product",(req,res)=>
{
    res.sendFile(__dirname+"/product.html")
})

app.listen(8080,console.log("server running on localhost 8080"))
