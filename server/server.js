import express from "express";
import { analyzeCode } from "./gemini.js";
import { saveBug,getBugs } from "./db.js";

const app  = express();
app.use(express.json());
const PORT= 3000 ;

app.get("/",(req, res) => { 
    res.send("BugCoach server is running")
});

app.get("/api/bugs",async (req, res) => { 
    try {
    const result=await getBugs();
    res.json(result);
  } catch (error) {
        console.log(error.message)
        res.status(500).json({error:"Cannot load the history."})
  }
});

app.post("/api/analyze",async (req,res) => {
    const language = req.body.language;
    const code =req.body.code ;
    const errorMessage = req.body.errorMessage;

    if (!code || !code.trim()){return res.status(400).json({error:"Please paste some code."})};
    if (language !== "Python" && language !== "JavaScript"){return res.status(400).json({error:"Please choose JavaScript or Python."})};
    if (code.length>5000){return res.status(400).json({ error: "Your code is too long (5000 characters max)" })};
    try{
        const result = await analyzeCode(language, code, errorMessage);
        try{
            for(const bug of result.bugs){
                await saveBug(language,code,bug);
            }
        }catch(error){
            console.error("Database error:", error.message);
        }
        
        res.json(result);
    }catch(error){
        console.log(error);
        return res.status(503).json({error: "The AI is busy. Please try again in a moment."})
    }    
});


app.listen(PORT, (error) => {
  if (error) {
    console.error("Server error:", error.message);
    return;
  }
  console.log(`Server running on http://localhost:${PORT}`);
});