const express = require('express');

const app = express();

app.length('/', (req, res, next) => {
    res.send('Hello World');
});

app.listen(3000);