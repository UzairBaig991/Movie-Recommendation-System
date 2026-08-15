require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

const DEFAULT_PORT = Number(process.env.PORT) || 5001;

function startServer(port) {
  return new Promise((resolve, reject) => {
    const server = app.listen(port, () => {
      console.log(`Server running on port ${port}`);
      resolve(server);
    });

    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        const nextPort = port + 1;
        console.warn(`Port ${port} busy, retrying on ${nextPort}`);
        resolve(startServer(nextPort));
        return;
      }
      reject(err);
    });
  });
}

async function start() {
  await connectDB();
  await startServer(DEFAULT_PORT);
}

start().catch(err => {
  console.error('Failed to start', err);
  process.exit(1);
});
