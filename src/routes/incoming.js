const express = require('express');
const router = express.Router();
const Account = require('../models/Account');
const Log = require('../models/Log');
const { body, validationResult } = require('express-validator');
const queue = require('../queues');

router.post('/server/incoming_data', [
  body().isObject().withMessage('Body must be JSON')
], async (req, res) => {
  try {
    const token = req.header('CL-X-TOKEN');
    const eventId = req.header('CL-X-EVENT-ID');
    if (!token || !eventId) return res.status(400).json({ success: false, message: 'Invalid Data' });
    const account = await Account.findOne({ app_secret_token: token });
    if (!account) return res.status(401).json({ success: false, message: 'Invalid Data' });
    const existing = await Log.findOne({ event_id: eventId });
    if (existing) return res.status(409).json({ success: false, message: 'Duplicate event_id' });
    const log = new Log({
      event_id: eventId,
      account: account._id,
      received_data: req.body,
      status: 'pending',
      received_timestamp: new Date()
    });
    await log.save();
    await queue.add({ logId: log._id.toString() });
    return res.json({ success: true, message: 'Data Received' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Invalid Data' });
  }
});

module.exports = router;
