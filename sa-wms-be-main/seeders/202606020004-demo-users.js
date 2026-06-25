// seeders/20260331221500-demo-users.js
import bcrypt from 'bcryptjs';
import crypto from 'crypto';

// Fixed UUIDs untuk user references di seeder lain
export const USER_IDS = {
  USER_01: '11111111-1111-1111-1111-111111111111',
  USER_02: '22222222-2222-2222-2222-222222222222',
  USER_03: '33333333-3333-3333-3333-333333333333',
  USER_04: '44444444-4444-4444-4444-444444444444',
  USER_05: '55555555-5555-5555-5555-555555555555',
};

export default {
  up: async (queryInterface, Sequelize) => {
    const salt = await bcrypt.genSalt(10);

    await queryInterface.bulkInsert('users', [
      {
        id: USER_IDS.USER_01,
        userNumber: 'USER_01',
        userName: 'John Doe',
        email: 'john.doe@example.com',
        phoneNumber: '081234567890',
        password: await bcrypt.hash('Password123!', salt),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: USER_IDS.USER_02,
        userNumber: 'USER_02',
        userName: 'Jane Smith',
        email: 'jane.smith@example.com',
        phoneNumber: '089876543210',
        password: await bcrypt.hash('securePass456!', salt),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: USER_IDS.USER_03,
        userNumber: 'USER_03',
        userName: 'Michael Johnson',
        email: 'michael.johnson@example.com',
        phoneNumber: '081987654321',
        password: await bcrypt.hash('MikePass789!', salt),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: USER_IDS.USER_04,
        userNumber: 'USER_04',
        userName: 'Sarah Williams',
        email: 'sarah.williams@example.com',
        phoneNumber: '082111222333',
        password: await bcrypt.hash('SarahPass321!', salt),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: USER_IDS.USER_05,
        userNumber: 'USER_05',
        userName: 'David Brown',
        email: 'david.brown@example.com',
        phoneNumber: '083444555666',
        password: await bcrypt.hash('DavidPass654!', salt),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('users', null, {});
  },
};
