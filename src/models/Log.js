const mongoose = require('mongoose');
const LogSchema = new mongoose.Schema({
  event_id: { type: String, required: true, unique: true, index: true },
  account: { type: mongoose.Schema.Types.ObjectId, ref: 'Account', required: true, index: true },
  destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination' },
  received_timestamp: { type: Date, default: Date.now },
  processed_timestamp: { type: Date },
  received_data: { type: Object },
  status: { type: String, enum: ['success','failed','pending'], default: 'pending' },
  error_message: { type: String }
});
module.exports = mongoose.model('Log', LogSchema);
