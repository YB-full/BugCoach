import pg from "pg";

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL
});

export async function saveBug(language,code,bug){
    await pool.query(
  "INSERT INTO bugs (language ,code,line,category,explanation,hint,fix) VALUES ($1, $2,$3,$4,$5,$6,$7)",
  [language, code,bug.line,bug.category,bug.explanation,bug.hint,bug.fix]
);
}

export async function getBugs(){
  const result =  await pool.query(
    "SELECT * FROM bugs ORDER BY created_at DESC LIMIT 50"
  );
  return result.rows;
}