const express = require("express")
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))

let users=[]
app.get("/",(req,res)=>
{
    res.sendFile(__dirname+"/add.html")
})
app.get("/users",(req,res)=>
{
    res.send(users)
})
app.post("/adduser",(req,res)=>
{
    user={username:req.body.name,age:req.body.age}
    users.push(user)
    res.send("user added")
})
app.post("/",(req,res)=>{
    
    const data = req.body
    let a = parseInt(data.txta)
    let b = parseInt(data.txtb)
    console.log(data)
     switch (data.btn) {
   case "+":
                res.send("sum "+(a+b))
            break;
        case "-":
                res.send("sub "+(a-b))
            break;
        case "*":
                res.send("mul "+(a*b))
            break;
        case "/":
                res.send("div "+(a/b))
            break;
            case "factorial":
                let fact=1
                for(i=1;i<=a;i++)
                {
                    fact=fact*i
                }
                res.send("factorial "+fact)
            break;
        case "avg":
                let sum=a+b
                let avg=sum/2
                res.send("avg "+avg)
            break;
        case "max":
                if(a>b)
                    res.send("max "+a)
                else
                    res.send("max "+b)
            break;
        case "min":
                if(a<b)
                    res.send("min "+a)
                else
                    res.send("min "+b)
            break;
        default:
                res.send("hell nahh")
            break;
    } 
   
})
app.listen(8080,()=>console.log("server running on localhost 8080"))