const express = require('express');
const router = express.Router();
const Account = require('../models/Account');
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/auth');

router.post('/', auth, [
  body('account_name').notEmpty()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, message: 'Invalid Data' });
  const { account_name, website } = req.body;
  const account = new Account({
    account_name,
    website,
    created_by: req.user._id,
    updated_by: req.user._id
  });
  await account.save();
  res.json({ success: true, account });
});

router.get('/', auth, async (req, res) => {
  const accounts = await Account.find().lean();
  res.json({ success: true, accounts });
});

module.exports = router;
