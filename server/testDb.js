import { pool, saveBug } from "./db.js";

await saveBug("Python", "print(a)", {
  line: 1,
  category: "undefined-or-null",
  explanation: "test",
  hint: "test",
  fix: "test",
});
const result=await pool.query("SELECT * FROM bugs");
console.log(result.rows);
await pool.end();

