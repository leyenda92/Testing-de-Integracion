const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const controller = require('../controllers/payments.controller');

router.post('/', auth, controller.pay);

module.exports = router;
