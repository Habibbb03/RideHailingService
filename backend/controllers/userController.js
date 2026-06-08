const pool = require('../config/db');
const bcrypt = require('bcryptjs');

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const [users] = await pool.query('SELECT id, name, email, role, phone, balance, created_at FROM users');
    res.status(200).json({ users });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

// Get single user
exports.getUserById = async (req, res) => {
  try {
    const [users] = await pool.query('SELECT id, name, email, role, phone, balance, created_at FROM users WHERE id = ?', [req.params.id]);
    if (users.length === 0) return res.status(404).json({ message: 'User tidak ditemukan' });
    res.status(200).json({ user: users[0] });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

// Create user
exports.createUser = async (req, res) => {
  try {
    const { name, email, password, role, phone } = req.body;
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const [result] = await pool.query(
      'INSERT INTO users (name, email, password, role, phone) VALUES (?, ?, ?, ?, ?)',
      [name, email, hashedPassword, role, phone]
    );
    res.status(201).json({ message: 'User berhasil dibuat', id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

// Update user
exports.updateUser = async (req, res) => {
  try {
    const { name, role, phone, balance } = req.body;
    await pool.query(
      'UPDATE users SET name = ?, role = ?, phone = ?, balance = ? WHERE id = ?',
      [name, role, phone, balance, req.params.id]
    );
    res.status(200).json({ message: 'User berhasil diupdate' });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    await pool.query('DELETE FROM users WHERE id = ?', [req.params.id]);
    res.status(200).json({ message: 'User berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};
