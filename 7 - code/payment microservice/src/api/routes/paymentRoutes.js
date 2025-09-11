// define 2 routes for payment microservice

const Router = require('@koa/router');
const paymentController = require('../../controllers/paymentController');

// set base path
const router = new Router({
  prefix: '/payments',
});

router.post('/confirm', paymentController.authorizePayment);
router.post('/:authId/capture', paymentController.capturePayment);

module.exports = router;
