import express from "express";
import { userInfo } from "os";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 8080;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.urlencoded({extended:true}));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));

let posts = [
    {
        username : "apnaCollege",
        content : "I love coding"
    },
    {
        username : "shivrajj.jagtap",
        content : "I am a developer"
    },
    {
        username : "riteshhood7",
        content : "i am react Developer"
    }
];

app.get("/posts",(req,res)=>{
    res.render("index",{posts});
})

app.post("/posts",(req,res)=>{
    let {username,content} = req.body;
    res.render("new",{username,content});
});

app.listen(port,()=>{
    console.log(`Server running on ${port}`);
})