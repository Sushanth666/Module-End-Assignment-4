const express = require('express');
const router = express.Router();
const caseController = require('../controllers/caseController');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware); // Protect all case routes

router.post('/', caseController.createCase);
router.patch('/:id', caseController.updateCase);
router.get('/customer/:customerId', caseController.getCasesByCustomer);
router.get('/:id', authMiddleware, caseController.getCaseById);
module.exports = router;
