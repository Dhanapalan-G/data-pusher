const express = require('express');
const router = express.Router();
const Destination = require('../models/Destination');
const auth = require('../middleware/auth');
const { body, validationResult } = require('express-validator');

router.post('/', auth, [
  body('account').notEmpty(),
  body('url').isURL(),
  body('method').notEmpty(),
  body('headers').isObject()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, message: 'Invalid Data' });
  const dest = new Destination(req.body);
  await dest.save();
  res.json({ success: true, dest });
});

router.get('/by-account/:accountId', auth, async (req, res) => {
  const dests = await Destination.find({ account: req.params.accountId }).lean();
  res.json({ success: true, dests });
});

module.exports = router;
