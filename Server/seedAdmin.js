import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import Admin from './Models/admin.js';

dotenv.config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Connected to MongoDB');

        const adminName = 'admin';
        const adminPassword = 'adminpassword'; // Change this to a secure password

        const existingAdmin = await Admin.findOne({ name: adminName });
        if (existingAdmin) {
            console.log('Admin already exists');
            process.exit();
        }

        const hashedPassword = await bcrypt.hash(adminPassword, 10);

        const newAdmin = new Admin({
            name: adminName,
            password: hashedPassword,
            role: 'admin',
        });

        await newAdmin.save();
        console.log('Admin created successfully');
        process.exit();
    } catch (error) {
        console.error('Error seeding admin:', error);
        process.exit(1);
    }
};

seedAdmin();
