const User = require('../models/User');

const seedAdmin = async () => {
  try {
    const adminExists = await User.findOne({ role: 'admin' });
    if (adminExists) return;

    await User.create({
      username: 'admin',
      email: 'admin@admin.com',
      password: 'Admin@123',
      role: 'admin'
    });

    console.log('✅ Default admin created — email: admin@admin.com | password: Admin@123');
    console.log('⚠️  Change the admin password after first login!');
  } catch (err) {
    console.error('❌ Failed to seed admin:', err.message);
  }
};

module.exports = seedAdmin;
