import express from "express";
import cors from "cors";

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

let quotes=[];
let id=1;

//test api

app.get("/", (req, res) =>{
    res.send("hello");
});

app.get("/api/quotes", (req, res)=>{
    res.json(quotes);
})

//Post 
app.post("/api/quotes", (req, res)=>{
    const {text} = req.body

    const newQuotes= {id: id++, text};
    quotes.push(newQuotes);
    res.status(201).json(newQuotes);
})



app.listen(PORT, () => console.log(`server is running on http://localhost:${PORT}`));