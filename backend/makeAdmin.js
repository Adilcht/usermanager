require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/user.model');

const makeAdmin = async (email) => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/user-manager');
        console.log('Connected to MongoDB');

        const user = await User.findOne({ email });
        if (!user) {
            console.log('User not found');
            process.exit(1);
        }

        user.isAdmin = true;
        await user.save();
        console.log('User updated to admin successfully');
    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
        process.exit(0);
    }
};

// Replace with the email of the user you want to make admin
makeAdmin('admin@example.com');
