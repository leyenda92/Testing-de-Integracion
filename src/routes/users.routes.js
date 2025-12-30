const router = require('express').Router();
const controller = require('../controllers/users.controller');

router.post('/', controller.create);

module.exports = router;
