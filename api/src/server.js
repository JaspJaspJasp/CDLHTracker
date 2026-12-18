const express = require('express');
const helmet = require('helmet');

const app = express();
const port = 3000;

app.disable('x-powered-by');
app.use(helmet());
app.use(express.json({ limit: '10kb' }));

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from Express' });
});

app.listen(port, () => {
  console.log(`CDLHTracker server listening on port ${port}`);
});