'use strict';

const express = require('express');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());

app.get('/', (req, res) => {
  res.send('Hello from Express with Helmet.');
});

app.listen(PORT, () => {
  console.log(`Listening on http://localhost:${PORT}`);
});
