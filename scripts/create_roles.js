require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../src/config/db');
const Role = require('../src/models/Role');

async function run(){
  await connectDB(process.env.MONGO_URI);
  const roles = ['Admin','Normal user'];
  for(const r of roles){
    const exists = await Role.findOne({ role_name: r });
    if(!exists){
      await Role.create({ role_name: r });
      console.log('Created role', r);
    }else{
      console.log('Role exists', r);
    }
  }
  process.exit(0);
}
run();
