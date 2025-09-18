require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./config/db');
const redis = require('./config/redis');
const authRoutes = require('./routes/auth');
const incoming = require('./routes/incoming');
const accounts = require('./routes/accounts');
const destinations = require('./routes/destinations');
const logs = require('./routes/logs');
const rateLimiter = require('./middleware/rateLimitPerAccount');

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/auth', authRoutes);
// apply rate limiter only to incoming endpoint
app.use('/server/incoming_data', rateLimiter);
app.use('/', incoming);
app.use('/accounts', accounts);
app.use('/destinations', destinations);
app.use('/logs', logs);

async function start(){
  await connectDB(process.env.MONGO_URI);
  app.listen(PORT, () => {
    console.log('Server running on port', PORT);
  });
}

start();
