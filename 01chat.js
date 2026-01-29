import ollama from 'ollama';
import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function ask(question) {
  const response = await ollama.chat({
    model: 'mistral',
    messages: [{ role: 'user', content: question }],
  });

  console.log('\nAI Answer:', response.message.content);
}

rl.question('Ask AI: ', async (q) => {
  await ask(q);
  rl.close();
});
