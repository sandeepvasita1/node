const express=require("express")
const app=express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.get("/",(req,res)=>{
    res.sendFile(__dirname+"/username.html")
})

users=[]
app.get("/user",(req,res)=>{
    res.send(users)
})

app.post("/user",(req,res)=>{
    user={username:req.body.name,age:req.body.age}
    users.push(user)
    // console.log(users)
    res.send("user added")
})

app.listen(8080,()=>console.log("server running on localhost:8080"))