const http =require("http")
const server=http.createServer((req,res)=>{
    res.write("hellow for node")
    res.write("we are warking http node module")
    res.end()
}).listen(8080,()=>console.log("server running on localhost:8080"))
