require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { initStorage } = require('./src/db');

const habitRoutes = require('./src/routes/habitRoutes');
const taskRoutes = require('./src/routes/taskRoutes');
const summaryRoutes = require('./src/routes/summaryRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

initStorage();

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'http://localhost:8080',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:3000'
];

if (process.env.CLIENT_URL && !allowedOrigins.includes(process.env.CLIENT_URL)) {
  allowedOrigins.push(process.env.CLIENT_URL);
}

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1 || process.env.NODE_ENV === 'development') {
      return callback(null, true);
    }
    return callback(new Error('CORS Policy: Origin not allowed'), false);
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    service: 'Task & Habit Tracker API',
    timestamp: new Date().toISOString()
  });
});

app.use('/api/habits', habitRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/summary', summaryRoutes);

app.use((req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    requestedPath: req.originalUrl
  });
});

app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err.stack || err);
  res.status(err.status || 500).json({
    error: 'Internal Server Error',
    message: err.message || 'An unexpected error occurred'
  });
});

app.listen(PORT, () => {
  console.log(`===========================================`);
  console.log(`Task & Habit Tracker Backend running on port ${PORT}`);
  console.log(`URL: http://localhost:${PORT}`);
  console.log(`Health: http://localhost:${PORT}/api/health`);
  console.log(`Allowed CORS: ${allowedOrigins.join(', ')}`);
  console.log(`===========================================`);
});

module.exports = app;
