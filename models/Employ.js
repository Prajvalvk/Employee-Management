const mongoose = require('mongoose');

const employSchema = new mongoose.Schema({
  Eid: Number,
  Ename: String,
  E_email: String,
  E_phone: Number,
  E_gender: String,
  E_address: String,
});

module.exports = mongoose.model('Employ', employSchema);