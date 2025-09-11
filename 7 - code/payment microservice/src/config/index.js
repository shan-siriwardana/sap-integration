// loads .env file contents into process.env
require('dotenv').config();

const config = {
  port: process.env.PORT || 3000,
  pspEndpoint: process.env.PSP_ENDPOINT || 'https://mock-psp.example.com',
};

module.exports = config;
