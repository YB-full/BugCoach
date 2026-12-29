import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from "./prompt.js";


const MODEL="gemini-3.1-flash-lite";


const geminiKey=process.env.GEMINI_API_KEY;
if (!geminiKey) {
  console.error('GEMINI_API_KEY is not set in the environment variables.');
  process.exit(1);
}

const client= new GoogleGenAI({
  apiKey: geminiKey,
});


function addLineNumbers(code){
  const lines=code.split("\n");
  const lineNumber=lines.map((line,index)=>{ return (index + 1) + ": " + line } );
  return lineNumber.join("\n");
}

async function analyzeCode(language, code, errorMessage) {
  const userMessage = `Language: ${language} 
  Code: ${addLineNumbers(code)} 
  Error message: ${errorMessage || "none"}`;
  const response = await client.models.generateContent({
    model:MODEL, 
    contents:userMessage,
    config:{systemInstruction:SYSTEM_PROMPT , responseMimeType: "application/json"}
    });
  return response.text;
}

//console.log(await askGemini("Say hello "))
const testCode=`const notes = [12, 15, 9];
let total = 0;
for (let i = 0; i <= notes.length; i++) {
  total += notes[i];
}
console.log(total / notes.length);`

console.time("analysis");
console.log(await analyzeCode("JavaScript", testCode, ""));
console.timeEnd("analysis");



