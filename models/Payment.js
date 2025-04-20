const { Schema: PaySchema, model: PayModel } = require('mongoose');

const paymentSchema = new PaySchema({
  order: { type: PaySchema.Types.ObjectId, ref: 'Order', required: true },
  user: { type: PaySchema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  method: String,
  status: { type: String, enum: ['Initiated','Success','Failed','Refunded'], default: 'Initiated' },
  transactionDate: { type: Date, default: Date.now }
});

module.exports = PayModel('Payment', paymentSchema);