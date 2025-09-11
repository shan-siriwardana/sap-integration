//Application Entry Point

const Koa = require('koa');
const bodyParser = require('koa-bodyparser');
const config = require('./config');
const paymentRoutes = require('./api/routes/paymentRoutes');

const app = new Koa();

// Middleware
app.use(bodyParser());

// mount routes
app.use(paymentRoutes.routes());
app.use(paymentRoutes.allowedMethods());

// Start the server
app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
});

// allow to import
module.exports = app;
