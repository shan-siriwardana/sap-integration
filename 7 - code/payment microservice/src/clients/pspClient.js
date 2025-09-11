// mock PSP client

async function authorizePayment(paymentDetails) {
  console.log(`[Mock PSP Client] Authorizing payment for checkout session: ${paymentDetails.checkoutSessionId}`);

  // Simulate a network delay
  await new Promise(resolve => setTimeout(resolve, 100));

  const mockAuthId = `auth_${Math.random().toString(36).substring(2, 11)}`;

  return {
    status: 'AUTHORIZED',
    authId: mockAuthId,
  };
}


async function capturePayment(authId) {
  console.log(`[Mock PSP Client] Capturing payment for authId: ${authId}`);

  // Simulate a network delay
  await new Promise(resolve => setTimeout(resolve, 100));

  const mockCaptureId = `cap_${Math.random().toString(36).substring(2, 11)}`;

  return {
    status: 'CAPTURED',
    captureId: mockCaptureId,
  };
}

module.exports = {
  authorizePayment,
  capturePayment,
};
