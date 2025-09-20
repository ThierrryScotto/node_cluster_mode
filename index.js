const express = require('express');
const app = express();

app.get('/heavytask', (req, res) => {
    let counter = 0;

    while(counter < 9000000000) {
        counter++;
    }

    res.end(`${counter} interaction request completed`);
})

app.get('/lighttask', (req, res) => {
    res.send('A simple HTTP request');
})

app.listen(3000, () => console.log('App listening on port 3000'));