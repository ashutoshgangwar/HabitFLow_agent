const express = require('express');
const { ChatOllama } = require('@langchain/community/chat_models/ollama');

const app = express();
const PORT = 3000;

app.use(express.json());

/* ============================
   Ollama LLM Setup
============================ */
const llm = new ChatOllama({
  baseUrl: 'http://localhost:11434',
  model: 'llama3',
  temperature: 0.2,
});

/* ============================
   Goal-Based Validation Logic
============================ */
function getMissingFields(data) {
  const missing = [];

  if (!data.name) missing.push('name');
  if (!data.email) missing.push('email');
  if (!data.skills) missing.push('skills');

  return missing;
}

/* ============================
   AI Response Generator
============================ */
async function generateAIResponse(status, missingFields) {
  let prompt = '';

  if (status === 'incomplete') {
    prompt = `
You are a polite job application assistant.
Ask the user to provide the following missing details:
${missingFields.join(', ')}.
Be short and professional.
`;
  } else {
    prompt = `
You are a job application assistant.
Thank the user for submitting all required details.
`;
  }

  const response = await llm.invoke(prompt);
  return response.content;
}

/* ============================
   API Endpoint
============================ */
app.post('/job-application', async (req, res) => {
  try {
    const userData = req.body;

    // Rule-based goal check
    const missingFields = getMissingFields(userData);

    // Decide status
    const status =
      missingFields.length > 0 ? 'incomplete' : 'complete';

    // AI-generated message
    const aiMessage = await generateAIResponse(
      status,
      missingFields
    );

    res.json({
      status,
      missingFields,
      message: aiMessage,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: 'AI processing failed',
    });
  }
});

/* ============================
   Server Start
============================ */
app.listen(PORT, () => {
  console.log(`AI Goal-Based Agent running on http://localhost:${PORT}`);
});
