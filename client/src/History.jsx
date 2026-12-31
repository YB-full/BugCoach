import { useEffect, useState } from "react";
export default function History() {
    const [bugs,setBugs] = useState([]);

    useEffect(() => {
    async function loadBugs() {
        const response = await fetch("/api/bugs");
        const data = await response.json();
        setBugs(data);
    }
    loadBugs();
    }, []);

    return (
        <div>
        <h2>Bugs</h2> 
        {bugs.map((bug) => (
        <div key={bug.id}>
            <h3>Line {bug.line} - {bug.category} </h3>
            <p>{bug.explanation}</p>
            <p>{bug.language}</p>
            {new Date(bug.created_at).toLocaleString()}
        </div>
        ))}
        </div>
    );
}