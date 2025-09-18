const express = require('express');
const router = express.Router();
const Log = require('../models/Log');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  const { account_id, status, from, to, page=1, limit=20 } = req.query;
  const q = {};
  if(account_id) q.account = account_id;
  if(status) q.status = status;
  if(from || to) q.received_timestamp = {};
  if(from) q.received_timestamp.$gte = new Date(from);
  if(to) q.received_timestamp.$lte = new Date(to);
  const logs = await Log.find(q).skip((page-1)*limit).limit(parseInt(limit)).lean();
  res.json({ success: true, logs });
});

module.exports = router;
