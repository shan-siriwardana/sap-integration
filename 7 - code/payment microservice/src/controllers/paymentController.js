// Handles the HTTP request/response logic for payments between the route and the service layer

const paymentService = require('../services/paymentService');

async function authorizePayment(ctx) {
  try {
    const { checkoutSessionId, paymentMethodId } = ctx.request.body;

    if (!checkoutSessionId || !paymentMethodId) {
      ctx.status = 400;
      ctx.body = { error: 'checkoutSessionId and paymentMethodId are required' };
      return;
    }

    const result = await paymentService.authorize({ checkoutSessionId, paymentMethodId });
    
    // set return status and body
    ctx.status = 200;
    ctx.body = result;
  } catch (error) {
    console.error('[Payment Controller] Error authorizing payment:', error);
    ctx.status = 500;
    ctx.body = { error: 'Internal Server Error' };
  }
}


async function capturePayment(ctx) {
  try {
    const { authId } = ctx.params;

    if (!authId) {
      ctx.status = 400;
      ctx.body = { error: 'authId is required' };
      return;
    }

    const result = await paymentService.capture(authId);
    ctx.status = 200;
    ctx.body = result;
  } catch (error) {
    console.error('[Payment Controller] Error capturing payment:', error);
    ctx.status = 500;
    ctx.body = { error: 'Internal Server Error' };
  }
}

module.exports = {
  authorizePayment,
  capturePayment,
};
