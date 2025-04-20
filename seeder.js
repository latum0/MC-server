// seeder.js
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Product = require('./models/Product');
const Cart = require('./models/Cart');
const Order = require('./models/Order');
const Comment = require('./models/Comment');
const Payment = require('./models/Payment');

async function seed() {
  try {
    // 1. Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✔️ Connected to MongoDB');

    // 2. Clear existing data
    await Promise.all([
      User.deleteMany(),
      Product.deleteMany(),
      Cart.deleteMany(),
      Order.deleteMany(),
      Comment.deleteMany(),
      Payment.deleteMany()
    ]);
    console.log('🗑 Cleared all collections');

    // 3. Create users
    const users = await User.insertMany([
      {
        name: 'Alice Buyer',
        email: 'alice@example.com',
        passwordHash: await bcrypt.hash('password123', 10),
        role: 'buyer'
      },
      {
        name: 'Bob Seller',
        email: 'bob@example.com',
        passwordHash: await bcrypt.hash('password123', 10),
        role: 'seller'
      },
      {
        name: 'Admin',
        email: 'admin@example.com',
        passwordHash: await bcrypt.hash('adminpass', 10),
        role: 'admin'
      }
    ]);
    console.log('👤 Created 3 users');

    // 4. Create products
    const sellerId = users.find(u => u.role === 'seller')._id;
    const products = await Product.insertMany([
      // ========== SALE PRODUCTS (4) ==========
      {
        title: 'ASUS ROG Strix Z790-E',
        description: 'Premium LGA 1700 ATX motherboard with PCIe 5.0 support, DDR5 compatibility, and advanced thermal cooling system',
        price: 499.99,
        salePrice: 449.99,
        isOnSale: true,
        saleEndDate: new Date('2024-12-31'),
        stock: 15,
        imageUrls: ['https://dlcdnwebimgs.asus.com/files/media/9A827026-9AD2-4CE7-9958-DB583A2DB6F8/v1/img/kv/ROG-Strix-Z790-E-Gaming.png'],
        category: 'Motherboard',
        seller: sellerId,
        isPublished: true
      },
      {
        title: 'Corsair Vengeance RGB 32GB DDR5',
        description: 'High-performance 6000MHz CL36 memory kit with dynamic RGB lighting and optimized heat spreader design',
        price: 149.99,
        salePrice: 129.99,
        isOnSale: true,
        saleEndDate: new Date('2024-12-31'),
        stock: 25,
        imageUrls: ['https://informatics-dz.com/wp-content/uploads/2023/09/Corsair-VENGEANCE-RGB-32GB-DD-3.webp'],
        category: 'RAM',
        seller: sellerId,
        isPublished: true
      },
      {
        title: 'NZXT H7 Flow Case',
        description: 'Modern mid-tower ATX chassis with tempered glass side panel and optimized airflow ventilation system',
        price: 149.99,
        salePrice: 129.99,
        isOnSale: true,
        saleEndDate: new Date('2024-12-31'),
        stock: 8,
        imageUrls: ['https://nzxt.com/assets/cms/34299/1712956448-h7-flow-rgb-pdp-large-radiator-support-primary-lg.png?auto=format&fit=max&h=900&w=672'],
        category: 'Case',
        seller: sellerId,
        isPublished: true
      },
      {
        title: 'Noctua NH-D15 Chromax Black',
        description: 'Premium dual-tower CPU cooler with Chromax Black coating and silent 140mm PWM fans for optimal cooling',
        price: 109.95,
        salePrice: 99.95,
        isOnSale: true,
        saleEndDate: new Date('2024-12-31'),
        stock: 12,
        imageUrls: ['https://noctua.at/pub/media/catalog/product/cache/0cdbea399f8ed06da39b3854134f6934/n/h/nh_d15_chromax_black_1_4.jpg'],
        category: 'Cooling',
        seller: sellerId,
        isPublished: true
      },

      // ========== BEST SELLERS (4) ==========
      {
        title: 'NVIDIA RTX 4080 Founders Edition',
        description: 'High-end 16GB GDDR6X graphics card with Ada Lovelace architecture and advanced ray tracing capabilities',
        price: 1199.99,
        stock: 8,
        imageUrls: ['https://m.media-amazon.com/images/I/71aGo71vVeL._AC_UF1000,1000_QL80_.jpg'],
        category: 'GPU',
        seller: sellerId,
        isPublished: true,
        isBestSeller: true
      },
      {
        title: 'AMD Ryzen 9 7950X',
        description: '16-core 32-thread desktop processor with 4.5GHz base clock and AMD 3D V-Cache technology',
        price: 699.99,
        stock: 10,
        imageUrls: ['https://click-dz.com/wp-content/uploads/2024/01/LD0005997321.jpg'],
        category: 'CPU',
        seller: sellerId,
        isPublished: true,
        isBestSeller: true
      },
      {
        title: 'Samsung 990 Pro 2TB',
        description: 'Blazing-fast PCIe 4.0 NVMe SSD with sequential read speeds up to 7,450MB/s and enhanced durability',
        price: 179.99,
        stock: 20,
        imageUrls: ['https://image-us.samsung.com/SamsungUS/home/computing/memory-storage/solid-state-drives/07302024/MZ-V9P2T0CW_S.COM_N01_CES_PS5_V01.jpg?$product-details-jpg$'],
        category: 'Storage',
        seller: sellerId,
        isPublished: true,
        isBestSeller: true
      },
      {
        title: 'Corsair RM850x PSU',
        description: '80+ Gold certified fully modular power supply with Zero RPM fan mode and 10-year warranty',
        price: 149.99,
        stock: 15,
        imageUrls: ['https://m.media-amazon.com/images/I/81k55rfk1iL.jpg'],
        category: 'PSU',
        seller: sellerId,
        isPublished: true,
        isBestSeller: true
      },

      // ========== EXPLORE PRODUCTS (8) ==========
      {
        title: 'Lian Li UNI FAN SL-INF',
        description: '3-pack of premium RGB case fans with infinite mirror design and seamless inter-connectivity',
        price: 89.99,
        stock: 30,
        imageUrls: ['https://lian-li.com/wp-content/uploads/2022/06/uni_fan_inf-black-00.jpg'],
        category: 'Cooling',
        seller: sellerId,
        isPublished: true,
        isFeatured: true
      },
      {
        title: 'ASUS TUF Gaming Monitor',
        description: '27-inch 1440p IPS display with 170Hz refresh rate and NVIDIA G-SYNC compatibility',
        price: 399.99,
        stock: 10,
        imageUrls: ['https://www.asus.com/media/global/gallery/rnzytqtxhqoshuut_setting_xxx_0_90_end_2000.png'],
        category: 'Accessories',
        seller: sellerId,
        isPublished: true,
        isFeatured: true
      }
      
    ]);
    console.log(`💻 Created ${products.length} products (4 sale, 4 best sellers, 8 explore)`);

    // 5. Create cart for Alice
    const buyerId = users.find(u => u.role === 'buyer')._id;
    await Cart.create({
      user: buyerId,
      items: [{ product: products[0]._id, quantity: 2 }]
    });
    console.log('🛒 Created cart');

    // 6. Create order and payment
    const order = await Order.create({
      user: buyerId,
      items: [{
        product: products[4]._id, // RTX 4080
        seller: sellerId,
        quantity: 1,
        priceAtPurchase: products[4].price
      }],
      totalAmount: products[4].price,
      status: 'Paid'
    });
    
    await Payment.create({
      order: order._id,
      user: buyerId,
      amount: order.totalAmount,
      method: 'credit_card',
      status: 'Success',
      transactionDate: new Date()
    });
    console.log('📦 Created order & payment');

    // 7. Create review
    await Comment.create({
      product: products[0]._id,
      user: buyerId,
      text: 'Excellent motherboard with great thermal performance and easy installation process',
      rating: 5,
      isApproved: true
    });
    console.log('💬 Created review');

    console.log('\n🎉 Seeding completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
}

// Execute the seed function
seed();