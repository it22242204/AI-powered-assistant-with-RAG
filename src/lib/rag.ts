import { GoogleGenerativeAI } from "@google/generative-ai";
import { findRelevantSections } from "./cv-data";

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  throw new Error("GEMINI_API_KEY is not set. Add it to your .env file.");
}
const genAI = new GoogleGenerativeAI(apiKey);
// Updated model identifier; adjust if Google changes naming again.
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// Diagnostic: test model availability at module load
model.generateContent("test").then(() => {
  console.log('✓ Gemini model gemini-1.5-flash is available');
}).catch((err: any) => {
  console.error('✗ Gemini model test failed:', err?.message ?? err);
  console.error('Try: gemini-1.5-flash, gemini-1.5-flash-latest, or gemini-pro');
});

export async function askAshokan(question: string): Promise<string> {
  // Use the improved CV-based retrieval system
  const relevantSections = findRelevantSections(question, 3);
  
  if (relevantSections.length === 0) {
    return "I don't have specific information about that in my CV. Please ask about Ashokan's education, work experience, projects, skills, or career goals.";
  }

  // Build context from relevant sections
  const context = relevantSections
    .map(section => `${section.category}:\n${section.content}`)
    .join('\n\n');

  const prompt = `You are Ashokan Kuganathan's personal assistant. Answer the question using ONLY the information provided below. Be detailed and comprehensive in your response.

CONTEXT FROM ASHOKAN'S CV:
${context}

QUESTION: ${question}

INSTRUCTIONS:
- Provide a detailed, informative answer based on the context
- Include specific details like technologies, dates, and achievements when available
- If the context contains the answer, explain it thoroughly
- Keep your response well-structured and professional
- If multiple relevant points exist, mention all of them

ANSWER:`;

  try {
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (err: any) {
    console.error('Gemini generateContent failed', err);
    // Fallback: return the context directly
    return `${context}\n\n(Note: LLM temporarily unavailable, showing raw CV content)`;
  }
}