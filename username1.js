const express = require("express")
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))

let users=[]
app.get("/",(req,res)=>
{
    res.send("user/user for user")
})
app.get("/user",(req,res)=>{
  res.send(users)  
})
app.post("/user",(req,res)=>{
    let username = req.body.name 
    let pwd = req.body.pwd
    let user = {name:username,pwd:pwd}
    users.push(user)
    res.send({msg:"Record added",data:users})
})
app.delete("/user/:username",(req,res)=>{
    let name = req.params.username
    let i = users.findIndex((e)=>e.name==name)
    users.splice(i,1)
      res.send({msg:"Record deleted",data:users})
})
app.put("/user",(req,res)=>{
      let username = req.body.name 
    let pwd = req.body.pwd
      let i = users.findIndex((e)=>e.name==username)
   
    users[i].pwd =pwd
    res.send({msg:"Record updated",data:users})
})
app.listen(8080,()=>console.log("server running on localhost 8080"))