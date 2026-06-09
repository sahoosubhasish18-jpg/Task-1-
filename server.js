const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');
const dbModule = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

(async function start() {
  const db = await dbModule.init();

  // attach db to req for simple access
  app.use((req, res, next) => { req.db = db; next(); });

  app.use('/api/auth', require('./routes/auth'));
  app.use('/api/products', require('./routes/products'));
  app.use('/api/orders', require('./routes/orders'));

  app.get('/api/health', (req, res) => res.json({ ok: true }));

  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
})();
