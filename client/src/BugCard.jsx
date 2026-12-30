export default function BugCard({ bug }){
    return (
    <div>
        <h3>Line {bug.line} - {bug.category} </h3>
        <p>{bug.explanation}</p>
    </div>
  );
}