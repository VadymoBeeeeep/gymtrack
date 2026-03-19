const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors({
origin: 'http://localhost:5173', 
credentials: true,
}));
app.use(express.json());

//test that serevr is working
app.get('/api/test', (req, res) => {
    res.json({status: 'ok', massage: 'GymTrack server is running'});
});

app.listen(PORT, () => {
    console.log(`GymTrack server running on http://localhost:${PORT}`);
});