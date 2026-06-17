const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

router.get('/', orderController.getOrders);
router.get('/create', orderController.getCreateOrder);
router.post('/create', orderController.postCreateOrder);
router.get('/update/:id', orderController.getUpdateOrder);
router.post('/update/:id', orderController.postUpdateOrder);
router.post('/delete/:id', orderController.deleteOrder);

module.exports = router;
