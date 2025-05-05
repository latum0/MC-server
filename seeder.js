import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Product from './models/Product.js';
import Order from './models/Order.js';
import 'dotenv/config';

async function seedOrders() {
  try {
    // 1. Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✔️ Connected to MongoDB');

    // 2. Clear only orders (keep users and products)
    await Order.deleteMany();
    console.log('🗑 Cleared orders collection');

    // 3. Get existing users and products
    const buyerId = new mongoose.Types.ObjectId('680becbed8e2df4e5773466b');
    const sellerId = new mongoose.Types.ObjectId('680becbed8e2df4e5773466c');
    
    const products = await Product.find({ user: sellerId });
    const buyer = await User.findById(buyerId);
    const seller = await User.findById(sellerId);

    if (!buyer || !seller) {
      throw new Error('Buyer or seller not found in database');
    }

    // 4. Create sample orders
    const orders = await Order.insertMany([
      {
        user: buyerId,
        items: [
          {
            product: products[0]._id, // NZXT Case
            seller: sellerId,
            quantity: 2,
            priceAtPurchase: products[0].price
          },
          {
            product: products[1]._id, // AMD Processor
            seller: sellerId,
            quantity: 1,
            priceAtPurchase: products[1].price
          }
        ],
        totalAmount: (products[0].price * 2) + products[1].price,
        status: 'Pending'
      },
      {
        user: buyerId,
        items: [
          {
            product: products[3]._id, // Corsair PSU
            seller: sellerId,
            quantity: 3,
            priceAtPurchase: products[3].price
          }
        ],
        totalAmount: products[3].price * 3,
        status: 'Shipped'
      },
      {
        user: buyerId,
        items: [
          {
            product: products[6]._id, // NVIDIA GPU
            seller: sellerId,
            quantity: 1,
            priceAtPurchase: products[6].price
          },
          {
            product: products[2]._id, // Samsung SSD
            seller: sellerId,
            quantity: 2,
            priceAtPurchase: products[2].price
          }
        ],
        totalAmount: products[6].price + (products[2].price * 2),
        status: 'Delivered'
      }
    ]);

    console.log(`📦 Created ${orders.length} orders for testing`);
    console.log('\n🎉 Order seeding completed!');
    process.exit(0);

  } catch (err) {
    console.error('❌ Order seeding failed:', err);
    process.exit(1);
  }
}

seedOrders();