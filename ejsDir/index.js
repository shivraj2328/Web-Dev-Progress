import express from "express";
import path from "path";
// import { fileURLToPath } from "url";

const app = express();
const port = 8080;
app.set("view engine","ejs");
// app.set("views",path.join(__dirname,"views"));

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

app.get("/",(req,res)=>{
    res.render("index.ejs");
})


app.listen(port,()=>{
    console.log(`Running on port ${port}`);
})