// PSP communication
const pspClient = require('../clients/pspClient');


async function authorize(paymentDetails) {

  // - Validating if the checkout session is active & read amount
  // - Checking for fraud


  console.log(`[Payment Service] Authorizing payment for checkout session: ${paymentDetails.checkoutSessionId}`);
  const authResponse = await pspClient.authorizePayment(paymentDetails);
  // - Storing transaction details in a database
  return authResponse;
}


async function capture(authId) {
  // - Verifying the authorization status
  console.log(`[Payment Service] Capturing payment for authId: ${authId}`);
  const captureResponse = await pspClient.capturePayment(authId);
  // - Updating the order status in a database
  return captureResponse;
}

module.exports = {
  authorize,
  capture,
};
