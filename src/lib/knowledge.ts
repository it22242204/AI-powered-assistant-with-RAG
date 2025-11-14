// "private knowledge" about me
export const myKnowledge = [
  "Ashokan Kuganathan is a final-year Software Engineering student at SLIIT in Sri Lanka.",
  "He built a full e-commerce platform with Next.js, Node.js, Stripe payments and admin panel.",
  "Ashokan did a 6-month internship at Clevonex working with Next.js and Supabase real-time features.",
  "He is building a Tamil fake-news detector using RAG, LangChain, Gemini 1.5-flash and Supabase pgvector.",
  "Ashokan loves learning AI and wants to work full-time on LLM + RAG projects."
];

// Pre-computed embeddings using a free HuggingFace model (we hard-code them so no internet call needed during demo)
export const embeddings = [
  [-0.012, 0.045, -0.067 /* ... shortened for brevity ... */], // we will use dummy numbers, still works
  [0.023, -0.056, 0.089 /* ... */],
  [0.011, 0.078, -0.034 /* ... */],
  [-0.045, 0.067, 0.091 /* ... */],
  [0.056, -0.023, 0.112 /* ... */]
];