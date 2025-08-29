const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load config.env from backend root
dotenv.config({ path: path.resolve(__dirname, '..', 'config.env') });

const User = require(path.resolve(__dirname, '..', 'models', 'user.model'));

async function main() {
  const email = process.argv[2] || process.env.ADMIN_EMAIL || 'admin@example.com';
  const password = process.argv[3] || process.env.ADMIN_PASSWORD || 'password123';

  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/user-manager';
  console.log('Connecting to', uri);

  await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });

  let user = await User.findOne({ email });
  if (user) {
    user.isAdmin = true;
    if (password) user.password = password; // pre-save hook will hash
    await user.save();
    console.log('Updated existing user to admin:', email);
  } else {
    user = new User({ email, password, isAdmin: true });
    await user.save();
    console.log('Created new admin user:', email);
  }

  await mongoose.disconnect();
}

main().then(() => process.exit(0)).catch(err => {
  console.error('Error creating admin:', err.message || err);
  process.exit(1);
});
