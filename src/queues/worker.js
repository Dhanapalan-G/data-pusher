require('dotenv').config();
const queue = require('./index');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Log = require('../models/Log');
const { deliverLogToDestinations } = require('../services/deliveryService');

async function start(){
  await connectDB(process.env.MONGO_URI);
  queue.process(async (job) => {
    const { logId } = job.data;
    const log = await Log.findById(logId);
    if(!log) throw new Error('Log not found');
    await deliverLogToDestinations(log);
  });
  queue.on('failed', (job, err) => {
    console.error('Job failed', job.id, err);
  });
  console.log('Worker started');
}
start();
