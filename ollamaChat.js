export async function askAI(question) {
  console.log('🟡 askAI called:', question);

  const response = await fetch('http://127.0.0.1:11434/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'mistral',
      messages: [{ role: 'user', content: question }],
      stream: false,
    }),
  });

  if (!response.ok) {
    throw new Error(`Ollama API error: ${response.status}`);
  }

  const data = await response.json();
  console.log('🟢 Ollama replied');
  return data.message.content;
}
