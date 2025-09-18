const mongoose = require('mongoose');
const logger = console;
module.exports = async function connectDB(uri){
  try{
    await mongoose.connect(uri, { });
    logger.log('MongoDB connected');
  }catch(err){
    logger.error('MongoDB connection error', err);
    process.exit(1);
  }
};
