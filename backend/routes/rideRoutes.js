const express = require('express');
const router = express.Router();
const rideController = require('../controllers/rideController');
const { verifyToken } = require('../middlewares/authMiddleware');
const { authorizeRole } = require('../middlewares/roleMiddleware');

router.use(verifyToken);

// Penumpang memesan perjalanan
router.post('/request', authorizeRole('penumpang'), rideController.requestRide);

// Driver melihat perjalanan yang tersedia
router.get('/available', authorizeRole('driver'), rideController.getAvailableRides);

// Driver menerima perjalanan
router.put('/:id/accept', authorizeRole('driver'), rideController.acceptRide);

// Update status (Driver: on_trip, completed; Penumpang: cancelled)
router.put('/:id/status', rideController.updateStatus);

// History untuk semua role
router.get('/history', rideController.getRideHistory);

module.exports = router;
