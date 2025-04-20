const { Schema, model } = require('mongoose');

const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['buyer','seller','admin'], default: 'buyer' },
  address: {
    street: String,
    city: String,
    postalCode: String,
    country: String
  }
}, { timestamps: true });

module.exports = model('User', userSchema);