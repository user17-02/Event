const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const check = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to:', process.env.MONGO_URI);
    const count = await User.countDocuments();
    console.log('Total users in DB:', count);
    const admin = await User.findOne({ email: 'admin@example.com' });
    console.log('Admin user found:', admin ? 'YES' : 'NO');
    if (admin) {
        console.log('Admin details:', { name: admin.name, email: admin.email, isAdmin: admin.isAdmin });
    }
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

check();
