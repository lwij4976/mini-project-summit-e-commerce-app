import dotenv from "dotenv";
dotenv.config();

export default {
  CARTS_SERVICE_URL: process.env.CARTS_SERVICE_URL,
  PRODUCTS_SERVICE_URL: process.env.PRODUCTS_SERVICE_URL,
  USER_SERVICE_URL: process.env.USER_SERVICE_URL,
  PORT: process.env.PORT || 9010,

  aws: {
    region: process.env.AWS_REGION,
    userPoolId: process.env.AWS_USER_POOL_ID,
    clientId: process.env.AWS_CLIENT_ID,
    tokenSecret: process.env.AWS_TOKEN_SECRET, // 
  },
};