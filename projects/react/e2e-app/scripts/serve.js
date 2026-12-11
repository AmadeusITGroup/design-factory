import express from 'express';
import path from 'node:path';

// Must be set before React is loaded through the dynamic imports below.
process.env.NODE_ENV = 'production';

const { createRequestHandler } = await import('@react-router/express');
const build = await import('../dist/server/index.js');
const clientDistFolder = path.join(import.meta.dirname, '../dist/client');
const port = process.env.REACT_PORT || 4202;

const app = express();
app.disable('x-powered-by');
app.use(express.static(clientDistFolder, { maxAge: '1y', index: false, redirect: false }));
app.use(createRequestHandler({ build }));

app.listen(port, '127.0.0.1', (error) => {
  if (error) {
    throw error;
  }

  console.log(`React e2e server listening on http://localhost:${port}`);
});
