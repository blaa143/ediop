 const sequelize = require('../config/database');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

const seedDatabase = async () => {
  try {
    await sequelize.sync({ force: true }); // Recreate tables
    const passwordHash = await bcrypt.hash('SecurePass2025!', 10);
    console.log('Hashed password for SecurePass2025!:', passwordHash);

    const users = await User.bulkCreate([
      { username: 'alice.johnson', password: passwordHash, role: 'Admin', expertise: null, availability: null },
      { username: 'bob.smith', password: passwordHash, role: 'Mentor', expertise: 'Web Development', availability: 'Weekdays 9-5' },
      { username: 'clara.davis', password: passwordHash, role: 'Mentor', expertise: 'Data Science', availability: 'Evenings' },
      { username: 'david.lee', password: passwordHash, role: 'Mentee', expertise: 'Beginner Web Development', availability: 'Flexible' },
      { username: 'emma.wilson', password: passwordHash, role: 'Mentee', expertise: 'Beginner Data Science', availability: 'Weekends' },
    ]);

    console.log('Database seeded successfully with users:', users.map(u => u.username));
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

if (require.main === module) {
  seedDatabase().then(() => process.exit(0));
}

module.exports = seedDatabase;