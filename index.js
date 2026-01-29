import ollama from 'ollama';

async function runAI() {
  const response = await ollama.chat({
    model: 'llama3',
    messages: [
      { role: 'system', content: 'You are a helpful AI assistant.' },
      { role: 'user', content: 'Explain Node.js in simple words.' }
    ],
  });

  console.log('response-----', response.message.content);
}

runAI();
