const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Goal-Based Agent Logic
function goalBasedAgent(data) {
  const missingFields = [];

  if (!data.name) missingFields.push('name');
  if (!data.email) missingFields.push('email');
  if (!data.skills) missingFields.push('skills');

  if (missingFields.length > 0) {
    return {
      status: 'incomplete',
      message: `Details collected, but these are still missing: ${missingFields.join(', ')}`
    };
  }

  return {
    status: 'complete',
    message: 'Thanks for submitting all your details!'
  };
}


// API Endpoint
app.post('/job-application', (req, res) => {
  const result = goalBasedAgent(req.body);
  res.json(result);
});

app.listen(PORT, () => {
  console.log(`Goal-Based Agent running on http://localhost:${PORT}`);
});
