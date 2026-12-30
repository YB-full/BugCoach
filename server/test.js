import { analyzeCode } from "./gemini.js";
import { samples } from "./samples.js";

for (const sample of samples) {
  console.log(`\n--- Sample ${sample.id} (${sample.language}) ---`);
  console.log("Expected:", sample.expectedLine, sample.expectedCategory);

  try {
    console.time("Time");
    const result = await analyzeCode(sample.language, sample.code, sample.errorMessage);
    console.timeEnd("Time");
    console.log("AI answer:", result.bugs);
  } catch (error) {
    console.timeEnd("Time");
    console.log("Error:", error.message);
  }
}