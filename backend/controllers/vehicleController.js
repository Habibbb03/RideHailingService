const pool = require('../config/db');

// Admin & Driver can get vehicles. Driver only sees theirs. Admin sees all.
exports.getVehicles = async (req, res) => {
  try {
    const { role, id } = req.user;
    let query = 'SELECT * FROM vehicles';
    let params = [];

    if (role === 'driver') {
      query += ' WHERE driver_id = ?';
      params.push(id);
    }

    const [vehicles] = await pool.query(query, params);
    res.status(200).json({ vehicles });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

// Add vehicle (Driver/Admin)
exports.addVehicle = async (req, res) => {
  try {
    const { driver_id, plate_number, type, brand } = req.body;
    
    // Jika driver yang request, set driver_id ke ID miliknya sendiri
    const targetDriverId = req.user.role === 'driver' ? req.user.id : driver_id;

    if (!targetDriverId || !plate_number || !type || !brand) {
      return res.status(400).json({ message: 'Semua field wajib diisi' });
    }

    const [result] = await pool.query(
      'INSERT INTO vehicles (driver_id, plate_number, type, brand) VALUES (?, ?, ?, ?)',
      [targetDriverId, plate_number, type, brand]
    );

    res.status(201).json({ message: 'Kendaraan berhasil ditambahkan', id: result.insertId });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Plat nomor sudah terdaftar' });
    }
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

// Update vehicle (Admin or the owner Driver)
exports.updateVehicle = async (req, res) => {
  try {
    const { plate_number, type, brand } = req.body;
    const vehicleId = req.params.id;

    // Pengecekan kepemilikan jika role adalah driver
    if (req.user.role === 'driver') {
      const [vehicles] = await pool.query('SELECT * FROM vehicles WHERE id = ? AND driver_id = ?', [vehicleId, req.user.id]);
      if (vehicles.length === 0) {
        return res.status(403).json({ message: 'Anda tidak berhak mengubah kendaraan ini' });
      }
    }

    await pool.query(
      'UPDATE vehicles SET plate_number = ?, type = ?, brand = ? WHERE id = ?',
      [plate_number, type, brand, vehicleId]
    );
    res.status(200).json({ message: 'Kendaraan berhasil diupdate' });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

// Delete vehicle (Admin or the owner Driver)
exports.deleteVehicle = async (req, res) => {
  try {
    const vehicleId = req.params.id;

    if (req.user.role === 'driver') {
      const [vehicles] = await pool.query('SELECT * FROM vehicles WHERE id = ? AND driver_id = ?', [vehicleId, req.user.id]);
      if (vehicles.length === 0) {
        return res.status(403).json({ message: 'Anda tidak berhak menghapus kendaraan ini' });
      }
    }

    await pool.query('DELETE FROM vehicles WHERE id = ?', [vehicleId]);
    res.status(200).json({ message: 'Kendaraan berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};
