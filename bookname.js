const express = require("express")
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))

let books=[]
app.get("/",(req,res)=>
{
    res.send("book/book for book")
})
app.get("/book",(req,res)=>{
  res.send(books)  
})
app.post("/book",(req,res)=>{
    let bookname = req.body.name 
    let author = req.body.aut
    let price = req.body.pri
    let book = {name:bookname,aut:author,pri:price}
    books.push(book)
    res.send({msg:"Record added",data:books})
})
app.delete("/book/:bookname",(req,res)=>{
    let name = req.params.bookname
    let i = books.findIndex((e)=>e.name==name)
    books.splice(i,1)
      res.send({msg:"Record deleted",data:books})
})
app.put("/book", (req, res) => {
    let bookname = req.body.name;
    let author = req.body.aut
    let price = req.body.pri;
    let i = books.findIndex((e)=>e.name==bookname)
    books[i].pri = price;

    res.send({msg: "Record updated",data: books});
})
app.listen(8080,()=>console.log("server running on localhost 8080"))