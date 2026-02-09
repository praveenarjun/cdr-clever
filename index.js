require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Clever CDP Backend is working correctly!' });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
