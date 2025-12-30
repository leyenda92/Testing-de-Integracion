const router = require('express').Router();
const controller = require('../controllers/products.controller');

router.post('/', controller.create);
router.get('/', controller.list);

module.exports = router;
