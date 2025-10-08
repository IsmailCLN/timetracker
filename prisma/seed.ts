import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // Check if admin already exists
  const existingAdmin = await prisma.user.findUnique({
    where: { email: 'admin@timetracker.com' },
  });

  if (existingAdmin) {
    console.log('⚠️  Admin user already exists!');
    console.log('Email:', existingAdmin.email);
    console.log('Username:', existingAdmin.username);
    return;
  }

  // Hash the password - Use a strong password
  const hashedPassword = await bcrypt.hash('Admin@2024$ecure!Pass', 10);

  // Create admin user
  const admin = await prisma.user.create({
    data: {
      email: 'admin@timetracker.com',
      username: 'admin',
      password: hashedPassword,
    },
  });

  console.log('✅ Admin user created successfully!');
  console.log('-----------------------------------');
  console.log('Email:', admin.email);
  console.log('Username:', admin.username);
  console.log('Password: Admin@2024$ecure!Pass');
  console.log('-----------------------------------');
  console.log('You can now login with these credentials.');
  console.log('⚠️  IMPORTANT: Change this password after first login!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
