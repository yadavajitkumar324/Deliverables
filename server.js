const express = require('express');
const importRouter = require('./import');
const { initializeDatabase } = require('./db');

const app = express();

initializeDatabase();

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/', (_req, res) => {
  res.type('html').send(`
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Submission Project</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 0;
            min-height: 100vh;
            display: grid;
            place-items: center;
            background: linear-gradient(135deg, #f5f7fb, #e9eef7);
            color: #1f2937;
          }
          .card {
            background: white;
            padding: 32px;
            border-radius: 16px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
            max-width: 640px;
          }
          h1 { margin-top: 0; }
          a {
            color: #2563eb;
            text-decoration: none;
          }
          a:hover { text-decoration: underline; }
          code {
            background: #f3f4f6;
            padding: 2px 6px;
            border-radius: 4px;
          }
        </style>
      </head>
      <body>
        <main class="card">
          <h1>Submission Project</h1>
          <p>Express app for CSV import, anomaly detection, and import reporting.</p>
          <ul>
            <li><a href="/health">/health</a></li>
            <li><a href="/import">/import</a></li>
          </ul>
          <p>Send a <code>POST</code> request to <code>/import</code> with a JSON body containing <code>csv</code>.</p>
        </main>
      </body>
    </html>
  `);
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/import', importRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

const port = Number(process.env.PORT) || 3000;

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

module.exports = app;
