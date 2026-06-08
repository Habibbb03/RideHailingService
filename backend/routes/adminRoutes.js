const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const vehicleController = require('../controllers/vehicleController');
const { verifyToken } = require('../middlewares/authMiddleware');
const { authorizeRole } = require('../middlewares/roleMiddleware');

router.use(verifyToken);
router.use(authorizeRole('admin'));

// User Management
router.get('/users', userController.getAllUsers);
router.get('/users/:id', userController.getUserById);
router.post('/users', userController.createUser);
router.put('/users/:id', userController.updateUser);
router.delete('/users/:id', userController.deleteUser);

// Vehicle Management (Admin view all, delete any)
router.get('/vehicles', vehicleController.getVehicles);
router.post('/vehicles', vehicleController.addVehicle);
router.put('/vehicles/:id', vehicleController.updateVehicle);
router.delete('/vehicles/:id', vehicleController.deleteVehicle);

module.exports = router;
