// Cart.js
import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const cartSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{ 
    product: { type: Schema.Types.ObjectId, ref: 'Product' }, 
    quantity: { type: Number, default: 1 } 
  }]
}, { timestamps: true });

export default model('Cart', cartSchema);