const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const controller = require('../controllers/orders.controller');

router.post('/', auth, controller.create);

module.exports = router;
