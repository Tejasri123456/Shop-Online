require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');

const products = [
  {
    title: 'AeroSound Wireless Headphones',
    description: 'High-fidelity audio with active noise cancellation, comfortable over-ear design, and 40-hour rechargeable battery life.',
    price: 99.99,
    category: 'Electronics',
    imageURL: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60',
    stockCount: 25,
  },
  {
    title: 'Kensington Classic Leather Wallet',
    description: 'Handcrafted premium full-grain leather bifold wallet with 8 RFID-blocking card slots and a dedicated bill compartment.',
    price: 34.99,
    category: 'Accessories',
    imageURL: 'https://images.unsplash.com/photo-1627124765135-566735d24caa?w=500&auto=format&fit=crop&q=60',
    stockCount: 50,
  },
  {
    title: 'ErgoComfort Office Chair',
    description: 'Ergonomic lumbar support desk chair with adjustable 3D armrests, mesh backrest, and smooth-rolling nylon casters.',
    price: 189.99,
    category: 'Furniture',
    imageURL: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=500&auto=format&fit=crop&q=60',
    stockCount: 12,
  },
  {
    title: 'PulseFit Smart Watch v2',
    description: 'Water-resistant smartwatch featuring 24/7 heart rate monitor, sleep tracking, built-in GPS, and active fitness coaching.',
    price: 129.99,
    category: 'Electronics',
    imageURL: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60',
    stockCount: 30,
  },
  {
    title: 'HydraFlow Vacuum Water Bottle',
    description: 'Double-walled insulated stainless steel bottle. Keeps drinks icy cold for 24 hours or steaming hot for 12 hours.',
    price: 24.99,
    category: 'Home & Kitchen',
    imageURL: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&auto=format&fit=crop&q=60',
    stockCount: 100,
  },
];

const seedDatabase = async () => {
  try {
    // 1. Establish Mongoose DB connection
    await connectDB();

    // 2. Clear out any existing products
    console.log('Clearing existing product list...');
    await Product.deleteMany();

    // 3. Seed product data
    console.log('Seeding new product catalog...');
    const createdProducts = await Product.insertMany(products);
    console.log(`Successfully seeded ${createdProducts.length} products!`);

    // 4. Close database connection
    mongoose.connection.close();
    console.log('Database connection closed.');
    process.exit(0);
  } catch (error) {
    console.error(`Database seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
