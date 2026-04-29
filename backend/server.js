const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// In-memory array instead of a database!
let notes = [{ id: 1, text: "Cloud lab started!" }];

app.get('/api/notes', (req, res) => res.json(notes));

app.post('/api/notes', (req, res) => {
    const newNote = { id: Date.now(), text: req.body.text };
    notes.push(newNote);
    res.status(201).json(newNote);
});

app.listen(5000, () => console.log('Backend running on port 5000'));