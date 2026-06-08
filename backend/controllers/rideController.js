const pool = require('../config/db');

// Request a ride (Penumpang)
exports.requestRide = async (req, res) => {
  try {
    const { pickup_location, dropoff_location, distance } = req.body;
    const passengerId = req.user.id;

    if (!pickup_location || !dropoff_location || !distance) {
      return res.status(400).json({ message: 'Lokasi dan jarak wajib diisi' });
    }

    // Simulasi tarif: Rp 5000 per km
    const fare = parseFloat(distance) * 5000;

    const [result] = await pool.query(
      'INSERT INTO rides (passenger_id, pickup_location, dropoff_location, distance, fare, status) VALUES (?, ?, ?, ?, ?, "requested")',
      [passengerId, pickup_location, dropoff_location, distance, fare]
    );

    res.status(201).json({ message: 'Perjalanan berhasil dipesan', rideId: result.insertId, fare });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

// Get available rides (Driver)
exports.getAvailableRides = async (req, res) => {
  try {
    const [rides] = await pool.query('SELECT * FROM rides WHERE status = "requested"');
    res.status(200).json({ rides });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

// Accept a ride (Driver)
exports.acceptRide = async (req, res) => {
  try {
    const rideId = req.params.id;
    const driverId = req.user.id;

    // Pastikan ride masih requested
    const [rides] = await pool.query('SELECT * FROM rides WHERE id = ?', [rideId]);
    if (rides.length === 0) return res.status(404).json({ message: 'Perjalanan tidak ditemukan' });
    if (rides[0].status !== 'requested') return res.status(400).json({ message: 'Perjalanan sudah diambil atau dibatalkan' });

    await pool.query('UPDATE rides SET driver_id = ?, status = "accepted" WHERE id = ?', [driverId, rideId]);
    res.status(200).json({ message: 'Perjalanan berhasil diterima' });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

// Update ride status (Driver/Penumpang)
exports.updateStatus = async (req, res) => {
  try {
    const rideId = req.params.id;
    const { status } = req.body;
    const userId = req.user.id;
    const role = req.user.role;

    const [rides] = await pool.query('SELECT * FROM rides WHERE id = ?', [rideId]);
    if (rides.length === 0) return res.status(404).json({ message: 'Perjalanan tidak ditemukan' });
    const ride = rides[0];

    // Validasi otorisasi: hanya driver yang bersangkutan, penumpang yang bersangkutan, atau admin
    if (role === 'driver' && ride.driver_id !== userId) return res.status(403).json({ message: 'Akses ditolak' });
    if (role === 'penumpang' && ride.passenger_id !== userId) return res.status(403).json({ message: 'Akses ditolak' });

    const validStatus = ['requested', 'accepted', 'on_trip', 'completed', 'cancelled'];
    if (!validStatus.includes(status)) return res.status(400).json({ message: 'Status tidak valid' });

    await pool.query('UPDATE rides SET status = ? WHERE id = ?', [status, rideId]);

    // Jika completed, kita bisa simulasikan pengurangan balance penumpang dan penambahan balance driver
    if (status === 'completed') {
      await pool.query('UPDATE users SET balance = balance - ? WHERE id = ?', [ride.fare, ride.passenger_id]);
      await pool.query('UPDATE users SET balance = balance + ? WHERE id = ?', [ride.fare, ride.driver_id]);
    }

    res.status(200).json({ message: `Status perjalanan diupdate menjadi ${status}` });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

// Get ride history
exports.getRideHistory = async (req, res) => {
  try {
    const { role, id } = req.user;
    let query = 'SELECT * FROM rides';
    let params = [];

    if (role === 'penumpang') {
      query += ' WHERE passenger_id = ?';
      params.push(id);
    } else if (role === 'driver') {
      query += ' WHERE driver_id = ?';
      params.push(id);
    }
    
    query += ' ORDER BY created_at DESC';

    const [rides] = await pool.query(query, params);
    res.status(200).json({ rides });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};
