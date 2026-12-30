import express from "express";
import { analyzeCode } from "./gemini.js";

const app  = express();
app.use(express.json());
const PORT= 3000 ;

app.get("/",(req, res) => { 
    res.send("BugCoach server is running")
});

app.post("/api/analyze",async (req,res) => {
    const language = req.body.language;
    const code =req.body.code ;
    const errorMessage = req.body.errorMessage;

    const result = await analyzeCode(language, code, errorMessage);
    res.json(result);
});


app.listen(PORT, (error) => {
  if (error) {
    console.error("Server error:", error.message);
    return;
  }
  console.log(`Server running on http://localhost:${PORT}`);
});