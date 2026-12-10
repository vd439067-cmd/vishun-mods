const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let modActive = false;
let userCount = 1984;
let accuracy = 97.2;

app.get('/status', (req, res) => {
    res.json({ modActive, userCount, accuracy: accuracy + '%' });
});

app.post('/activate', (req, res) => {
    modActive = true;
    accuracy = 98.3;
    userCount += 1;
    res.json({ success: true, message: 'Auto head activated' });
});

app.post('/deactivate', (req, res) => {
    modActive = false;
    accuracy = 92.1;
    res.json({ success: true, message: 'Auto head deactivated' });
});

app.listen(3000, () => console.log('VISHUN MODS backend on http://localhost:3000'));
