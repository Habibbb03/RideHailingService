const express = require('express');
const router = express.Router();
const rideController = require('../controllers/rideController');
const { verifyToken } = require('../middlewares/authMiddleware');
const { authorizeRole } = require('../middlewares/roleMiddleware');

router.use(verifyToken);
router.use(authorizeRole('penumpang'));

// Penumpang memesan perjalanan
router.post('/rides', rideController.requestRide);

// Penumpang membatalkan perjalanan (update status)
router.put('/rides/:id/status', rideController.updateStatus);

// History penumpang
router.get('/history', rideController.getRideHistory);

module.exports = router;
