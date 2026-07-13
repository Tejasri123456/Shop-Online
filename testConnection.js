require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');
const Cart = require('./models/Cart');
const Order = require('./models/Order');

const runTest = async () => {
  console.log('Starting ShopEZ Database Layer Verification...');
  
  // 1. Connect to DB
  await connectDB();
  
  // 2. Validate models
  console.log('\nValidating Registered Mongoose Models:');
  console.log(`- User Model registered: ${!!User}`);
  console.log(`- Product Model registered: ${!!Product}`);
  console.log(`- Cart Model registered: ${!!Cart}`);
  console.log(`- Order Model registered: ${!!Order}`);
  
  console.log('\nVerification complete. Exiting.');
  process.exit(0);
};

runTest();
