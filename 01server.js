const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Environment (4 rooms)
let rooms = {
  room1: 'clean',
  room2: 'clean',
  room3: 'dirty',
  room4: 'clean',
};

// Simple Reflex Agent Logic
function reflexAgent(roomStatus) {
  if (roomStatus === 'dirty') {
    return 'clean';
  }
  return 'no_action';
}

// API to run agent
app.get('/run-agent', (req, res) => {
  let actions = {};

  for (let room in rooms) {
    const action = reflexAgent(rooms[room]);

    if (action === 'clean') {
      rooms[room] = 'clean';
      actions[room] = '🧹 Cleaned';
    } else {
      actions[room] = '✅ Already clean';
    }
  }

  res.json({
    message: 'Agent executed successfully',
    result: actions,
    finalRoomStatus: rooms,
  });
});

app.listen(PORT, () => {
  console.log(`AI Agent server running on http://localhost:${PORT}`);
});
