import { useState } from "react";
import { useRef } from "react";
import Editor from "@monaco-editor/react";
import { Moon, Sun } from "lucide-react";

import "./App.css";
import BugCard from "./BugCard.jsx";
import History from "./History.jsx";

export default function App() {
  const [code, setCode] = useState("");
  const [theme, setTheme] = useState("vs-dark");
  const [language, setLanguage] = useState("JavaScript");
  const [errorMessage,setErrorMessage]=useState("");
  const [error, setError] = useState("");
  const [result,setResult]=useState(null);
  const highlighter = useRef(null);
  const [loading, setLoading] =useState(false);
  

  async function handleAnalyze() {
    setLoading(true);
    setError("");
    setResult(null);
    highlighter.current.clear();
    try{
      const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ language, code, errorMessage }),
        });
        

        const data = await response.json();
        if (!response.ok) {
          setError(data.error);
        }else{
          setResult(data);
          highlighter.current.set(data.bugs.map(
            (bug) => ({ 
              range: { startLineNumber: bug.line, startColumn: 1, endLineNumber: bug.line, endColumn: 1 },
              options: { isWholeLine: true, className: "bug-line" },
            })
          ))
        }
    }catch{
      setError("Cannot reach the server. Please try again.");
    }finally{
    setLoading(false);
    }
}

function handleMount(editor){
  highlighter.current =editor.createDecorationsCollection([])
}



  return (
    <div className={theme === "vs-dark" ? "app dark" : "app light"}>
      <header className="header">
        <h1>BugCoach</h1>
        <label className="toggle" name="theme">
          <input
            type="checkbox"
            aria-label="Dark mode"
            checked={theme === "vs-dark"}
            onChange={() => setTheme(theme === "vs-dark" ? "light" : "vs-dark")}
          />
          <span className="slider">
            <span className="knob">
              {theme === "vs-dark" ? <Moon size={14} /> : <Sun size={14} />}
            </span>
          </span>
        </label>
      </header>
      <select
        name="language"
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
      >
        <option value="JavaScript">JavaScript</option>
        <option value="Python">Python</option>
      </select>
      <Editor
        height="50vh"
        language={language.toLowerCase()}
        theme={theme}
        options={{
          placeholder: "Paste your code here",
          minimap: { enabled: false },
          renderValidationDecorations: "off",
          scrollBeyondLastLine: false,
        }}
        value={code}
        onChange={(newCode) => setCode(newCode)}
        onMount={handleMount}
      />
      <textarea 
      name="errorMessage"
      value={errorMessage}
      onChange={(event) => setErrorMessage(event.target.value)} 
      placeholder="Error message (optional)"
      rows={2}
      /> 
      <button className="primary" onClick={handleAnalyze} disabled={loading}>
        { loading == true ? "Analysing..." : "Find the bug" }
      </button>
      {error && <p>{error}</p>}
      {result && <p>{result.message}</p>}
      {result && result.bugs.map((bug, index) => (
        <BugCard key={index} bug={bug} />
    ))}
     <History />
    </div>
  );
}

