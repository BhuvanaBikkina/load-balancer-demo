const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Hello from Node.js Server');
});

app.listen(8080, () => {
    console.log('Node server running on port 8080');
});