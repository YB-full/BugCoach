const geminiKey=process.env.GEMINI_API_KEY;
if (!geminiKey) {
  console.error('GEMINI_API_KEY is not set in the environment variables.');
  process.exit(1);
}

console.log('API KEY found');



