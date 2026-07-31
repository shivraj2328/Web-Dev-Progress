import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 8080;

app.set("view engine", "ejs");
// Add this line to tell express where to find your views folder
app.set("views", path.join(__dirname, "views")); 

app.get("/ig/:username", (req, res) => {
    let { username } = req.params;
    res.render("insta.ejs", { username });
});

app.listen(port, () => {
    console.log(`Listening to the port ${port}`);
});
