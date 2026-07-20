import express from 'express'
const app = express();

const port = 3001;

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})

// app.use((req,res)=>{
//     res.send("<h1>Fruits</h1><ul><li>Apple</li><li>Banana</li><li>Pear</li></ul>")
//     console.log("request recieved");
// })

app.get('/', (req, res) => { 
    res.send('Hello you contacted root path'); 
}); 

app.get('/apple', (req, res) => { 
    res.send('You contacted apple path'); 
}); 

app.get("/:username/:id",(req,res)=>{
    let {username,id}= req.params;
    let htmlStr = `<h1>Welcome to the page of @${username}</h1>`;
    res.send(htmlStr);
})

app.get("/search",(req,res)=>{
    let {q} = req.query;
    res.send(`Search results for: ${q}`)

})

// Express v5 Correct Wildcard Route
app.get('/*any', (req, res) => { 
    res.send("This path doesn't exist"); 
}); 



app.post("/",(req,res)=>{
    res.send("You sent a POST request");
})