const Destination = require('../models/Destination');
const Account = require('../models/Account');
const Log = require('../models/Log');
const axios = require('axios');

async function deliverLogToDestinations(log){
  const account = await Account.findById(log.account);
  const destinations = await Destination.find({ account: account._id });
  for(const dest of destinations){
    try{
      const headers = Object.fromEntries(dest.headers);
      headers['CL-X-EVENT-ID'] = log.event_id;
      headers['CL-X-TOKEN'] = account.app_secret_token;
      await axios({
        url: dest.url,
        method: dest.method,
        headers,
        data: log.received_data,
        timeout: 10000
      });
      await Log.findByIdAndUpdate(log._id, { status: 'success', processed_timestamp: new Date() });
    }catch(err){
      await Log.findByIdAndUpdate(log._id, { status: 'failed', processed_timestamp: new Date(), error_message: err.message });
    }
  }
}

module.exports = { deliverLogToDestinations };
