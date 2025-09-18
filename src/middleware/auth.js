const jwt = require('jsonwebtoken');
const User = require('../models/User');
module.exports = async function(req, res, next){
  const token = req.header('Authorization') && req.header('Authorization').split(' ')[1];
  if(!token) return res.status(401).json({ success:false, message: 'Unauthorized' });
  try{
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if(!user) return res.status(401).json({ success:false, message: 'Unauthorized' });
    req.user = user;
    next();
  }catch(err){
    return res.status(401).json({ success:false, message: 'Unauthorized' });
  }
};
