const { Schema: OSchema, model: OModel } = require('mongoose');

const orderSchema = new OSchema({
  user: { type: OSchema.Types.ObjectId, ref: 'User', required: true },
  items: [{ product: { type: OSchema.Types.ObjectId, ref: 'Product' }, seller: { type: OSchema.Types.ObjectId, ref: 'User' }, quantity: Number, priceAtPurchase: Number }],
  totalAmount: Number,
  status: { type: String, enum: ['Pending','Paid','Shipped','Delivered','Cancelled'], default: 'Pending' },
  payment: { type: OSchema.Types.ObjectId, ref: 'Payment' }
}, { timestamps: true });

module.exports = OModel('Order', orderSchema);