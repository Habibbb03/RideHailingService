const express = require('express');
const router = express.Router();
const rideController = require('../controllers/rideController');
const vehicleController = require('../controllers/vehicleController');
const { verifyToken } = require('../middlewares/authMiddleware');
const { authorizeRole } = require('../middlewares/roleMiddleware');

router.use(verifyToken);
router.use(authorizeRole('driver'));

// Manajemen Kendaraan Driver
router.get('/vehicles', vehicleController.getVehicles);
router.post('/vehicles', vehicleController.addVehicle);
router.put('/vehicles/:id', vehicleController.updateVehicle);
router.delete('/vehicles/:id', vehicleController.deleteVehicle);

// Manajemen Order (Perjalanan)
router.get('/rides/available', rideController.getAvailableRides);
router.put('/rides/:id/accept', rideController.acceptRide);
router.put('/rides/:id/status', rideController.updateStatus);
router.get('/history', rideController.getRideHistory);

module.exports = router;
