const express = require("express");
const app=express();
const port = 8080;
const path=require("path");
const { v4: uuidv4 } = require('uuid');



app.use(express.urlencoded({extended:true}));

app.set("views engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

app.listen(port,()=>{
    console.log("listening to port 8080");
})

let posts =[
    {
        id:uuidv4() ,
        username : "apna college",
        content : "I love coding"
    },
    {
        id:uuidv4(),
        username : "addy",
        content: "badmosh billo"
    },
    {
        id:uuidv4(),
        username: "badmash billo",
        content : "meowwwww ghop ghop ghop"
    }
];

// First API: GET ---> to get all post (index page):

app.get("/posts",(req,res)=>{
    res.render("index.ejs", {posts});
})


// Second APi: CREATE--->
app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
})

app.post("/posts",(req,res)=>{
    let {username,content}= req.body;
    let     id=uuidv4();
    posts.push({id,username,content});
    res.redirect("/posts")
})

// Third API : show route 
app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post = posts.find((p)=>id===p.id);      // find function for array of objects----> google it
    res.render("show.ejs",{post});
})
