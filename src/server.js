const { createServer } = require('node:http');
const app = require('./app');

const port = Number(process.env.PORT ?? 3000);

createServer(app).listen(port, '0.0.0.0', () => {
  console.log(`Listening on port ${port}`);
});
