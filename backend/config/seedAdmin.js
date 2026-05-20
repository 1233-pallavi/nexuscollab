const User = require('../models/User');

const seedAdmin = async () => {
  try {
    const adminExists = await User.findOne({ role: 'admin' });
    if (adminExists) return;

    const username = process.env.ADMIN_USERNAME || 'admin';
    const email    = process.env.ADMIN_EMAIL    || 'admin@admin.com';
    const password = process.env.ADMIN_PASSWORD || 'Admin@123';

    await User.create({ username, email, password, role: 'admin' });

    console.log(`✅ Default admin created — email: ${email}`);
    console.log('⚠️  Change the admin password after first login!');
  } catch (err) {
    console.error('❌ Failed to seed admin:', err.message);
  }
};

module.exports = seedAdmin;
