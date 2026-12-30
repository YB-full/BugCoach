import { useState } from "react";

export default function BugCard({ bug }){
    const [showHint,setShowHint] = useState(false);
    const [showFix,setShowFix] = useState(false);

    return (
    <div>
        <h3>Line {bug.line} - {bug.category} </h3>
        <p>{bug.explanation}</p>
        <div className="bug-actions">
            <button className="secondary" onClick={() =>setShowHint(true)}>
            Show Hint
            </button>
            <button className="secondary" onClick={() =>setShowFix(true)}>
            Show Fix
        </button>
     </div>
    <p>{showHint && bug.hint }</p>
    <pre>{showFix && bug.fix }</pre>
    </div>

  );
}