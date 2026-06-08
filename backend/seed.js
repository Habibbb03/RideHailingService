const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function seed() {
  try {
    const connection = await mysql.createConnection({
      socketPath: process.env.DB_SOCKET || undefined,
      host: process.env.DB_SOCKET ? undefined : (process.env.DB_HOST || 'localhost'),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'ride_hailing_db',
    });

    console.log('Terhubung ke database, memulai proses seeding...');

    // Hapus data lama (karena ada constraint foreign key ON DELETE CASCADE, menghapus users akan menghapus vehicles & rides)
    await connection.query('SET FOREIGN_KEY_CHECKS = 0');
    await connection.query('TRUNCATE TABLE rides');
    await connection.query('TRUNCATE TABLE vehicles');
    await connection.query('TRUNCATE TABLE users');
    await connection.query('SET FOREIGN_KEY_CHECKS = 1');

    console.log('Data lama berhasil dihapus.');

    const salt = await bcrypt.genSalt(10);

    // 1. Seed Admin
    const adminPass = await bcrypt.hash('admin123', salt);
    await connection.query(
      'INSERT INTO users (name, email, password, role, phone, balance) VALUES (?, ?, ?, ?, ?, ?)',
      ['Administrator', 'admin@mail.com', adminPass, 'admin', '0800000000', 0]
    );

    // 2. Seed Driver 1
    const driverPass1 = await bcrypt.hash('driver123', salt);
    const [driver1Result] = await connection.query(
      'INSERT INTO users (name, email, password, role, phone, balance) VALUES (?, ?, ?, ?, ?, ?)',
      ['Driver Budi', 'driver1@mail.com', driverPass1, 'driver', '0811111111', 50000]
    );
    const driver1Id = driver1Result.insertId;

    // Seed Kendaraan Driver 1
    await connection.query(
      'INSERT INTO vehicles (driver_id, plate_number, type, brand) VALUES (?, ?, ?, ?)',
      [driver1Id, 'B 1234 XYZ', 'Mobil', 'Toyota Avanza']
    );

    // 3. Seed Driver 2
    const driverPass2 = await bcrypt.hash('driver123', salt);
    await connection.query(
      'INSERT INTO users (name, email, password, role, phone, balance) VALUES (?, ?, ?, ?, ?, ?)',
      ['Driver Andi', 'driver2@mail.com', driverPass2, 'driver', '0822222222', 0]
    );

    // 4. Seed Penumpang 1
    const userPass1 = await bcrypt.hash('user123', salt);
    await connection.query(
      'INSERT INTO users (name, email, password, role, phone, balance) VALUES (?, ?, ?, ?, ?, ?)',
      ['Penumpang Citra', 'penumpang1@mail.com', userPass1, 'penumpang', '0833333333', 100000]
    );

    // 5. Seed Penumpang 2
    const userPass2 = await bcrypt.hash('user123', salt);
    await connection.query(
      'INSERT INTO users (name, email, password, role, phone, balance) VALUES (?, ?, ?, ?, ?, ?)',
      ['Penumpang Dika', 'penumpang2@mail.com', userPass2, 'penumpang', '0844444444', 50000]
    );

    console.log('Proses Seeding Selesai!');
    console.log('Berikut data dummy yang bisa digunakan login:');
    console.log('- admin@mail.com / admin123');
    console.log('- driver1@mail.com / driver123');
    console.log('- penumpang1@mail.com / user123');
    
    await connection.end();
  } catch (error) {
    console.error('Terjadi kesalahan saat seeding:', error);
  }
}

seed();
