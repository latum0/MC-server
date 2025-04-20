const { Schema: CSchema, model: CModel } = require('mongoose');

const cartSchema = new CSchema({
  user: { type: CSchema.Types.ObjectId, ref: 'User', required: true },
  items: [{ 
    product: { type: CSchema.Types.ObjectId, ref: 'Product' }, 
    quantity: { type: Number, default: 1 } 
  }]
}, { timestamps: true });

module.exports = CModel('Cart', cartSchema);