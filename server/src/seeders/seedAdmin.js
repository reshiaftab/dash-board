import mongoose from 'mongoose';
import dotenv from 'dotenv';
import 'colors';
import User from '../models/User.js';
import config from '../config/config.js';

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(config.mongo.uri, config.mongo.options);
    console.log('✅ Database connected successfully'.green);

    const existingAdmin = await User.findOne({ email: config.admin.email });

    if (existingAdmin) {
      console.log(`ℹ️  Admin user already exists: ${config.admin.email}`.yellow);
      process.exit(0);
    }

    const admin = await User.create({
      name: config.admin.name,
      email: config.admin.email,
      password: config.admin.password,
      role: 'admin',
      isActive: true,
    });

    console.log('\n🎉 Admin user created successfully!'.green.bold);
    console.log('\n📧 Login Credentials:'.cyan);
    console.log(`   Email:    ${config.admin.email}`.white);
    console.log(`   Password: ${config.admin.password}`.white);
    console.log(`   Role:     ${admin.role}\n`.white);

    process.exit(0);
  } catch (error) {
    console.error(`❌ Error seeding admin user: ${error.message}`.red.bold);
    process.exit(1);
  }
};

seedAdmin();
