const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController');
const authMiddleware = require('../middleware/auth');

// Only import Customer in models or controllers, not here multiple times

// Protect routes with authMiddleware and map routes to controller functions
router.use(authMiddleware);

router.get('/', customerController.getAllCustomers);
router.post('/', customerController.createCustomer);
router.patch('/:id', customerController.updateCustomer);
router.delete('/:id', customerController.deleteCustomer);

module.exports = router;
