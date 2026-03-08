const express = require("express");
const router = express.Router();

// Import OpenAI if available
let OpenAI;
try {
  OpenAI = require("openai");
} catch (error) {
  console.warn(
    "OpenAI package not installed. LLM hints will not be available.",
  );
}

// POST /api/hints - Get AI hint for assignment
router.post("/", async (req, res) => {
  try {
    const { assignmentId, currentQuery, question } = req.body;

    if (!assignmentId || !question) {
      return res
        .status(400)
        .json({ error: "Assignment ID and question are required" });
    }

    // Check if LLM is configured
    const openaiApiKey = process.env.OPENAI_API_KEY;
    const geminiApiKey = process.env.GEMINI_API_KEY;

    if (!openaiApiKey && !geminiApiKey) {
      return res.json({
        hint: "AI hints are not configured. Please check your environment variables for OpenAI or Gemini API keys.",
      });
    }

    let hint = "";

    if (openaiApiKey) {
      hint = await getOpenAIHint(question, currentQuery);
    } else if (geminiApiKey) {
      hint = await getGeminiHint(question, currentQuery);
    }

    res.json({ hint });
  } catch (error) {
    console.error("Hint generation error:", error);
    res.status(500).json({
      error: "Failed to generate hint",
      hint: "Unable to generate hint at this time. Please try again later.",
    });
  }
});

// Get hint from OpenAI
async function getOpenAIHint(question, currentQuery) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const prompt = `You are a SQL tutor helping a student learn SQL. The student is working on this assignment:

"${question}"

${currentQuery ? `Their current query is: "${currentQuery}"` : "They haven't started writing a query yet."}

Provide a helpful hint that guides them toward the solution without giving away the complete answer. Focus on SQL concepts, syntax, or logical steps they should consider. Keep the hint concise and encouraging.

Important: Do NOT provide the complete SQL query or solution. Only give conceptual guidance.`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 150,
      temperature: 0.7,
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error("OpenAI API error:", error);
    return "I'm having trouble generating a hint right now. Try thinking about what tables and columns you need, and what SQL operations might help you get the desired result.";
  }
}

// Get hint from Gemini (placeholder - would need actual Gemini SDK)
async function getGeminiHint(question, currentQuery) {
  // This is a placeholder. In a real implementation, you would use the Google AI SDK
  // For now, return a generic hint
  return "Consider what SQL clauses you need to filter, join, or aggregate the data. Think about the relationships between tables and what information you want to extract.";
}

module.exports = router;
