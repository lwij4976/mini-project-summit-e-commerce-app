import cartServiceInstance from '../utils/CartServiceInstance.utils.js';
import { HEADERS } from '../constants/headers.js';
import logger from '../utils/logger.utils.js';

export const getCartItems = async (req) => {
  logger.info('Service: getCartItems called');
  try {
    // ✅ Always parse to integer — Spring Boot expects Long not String
    const userId = parseInt(req.user?.sub || req.user?.userId, 10);
    logger.info(`Service: fetching cart for userId: ${userId}`);

    const response = await cartServiceInstance.get(`/user/${userId}`, {
      headers: {
        Authorization:        req.headers.authorization,
        [HEADERS.USER_ID]:    String(userId),
        [HEADERS.USER_GROUP]: req.headers[HEADERS.USER_GROUP],
      },
    });

    logger.info('Service: getCartItems success');
    return response.data;
  } catch (error) {
    logger.error(`Service: getCartItems failed - ${error.message}`);
    throw error;
  }
};

export const addCartItem = async (req) => {
  logger.info('Service: addCartItem called');
  try {
    const userId = parseInt(req.user?.sub || req.user?.userId, 10);

    const cartData = {
      user_id:    userId,                              // ✅ integer
      product_id: parseInt(req.body.product_id, 10),  // ✅ integer
      quantity:   parseInt(req.body.quantity, 10),     // ✅ integer
    };

    logger.info(`Service: addCartItem payload: ${JSON.stringify(cartData)}`);

    const response = await cartServiceInstance.post('/', cartData, {
      headers: {
        Authorization:        req.headers.authorization,
        [HEADERS.USER_ID]:    String(userId),
        [HEADERS.USER_GROUP]: req.headers[HEADERS.USER_GROUP],
      },
    });

    logger.info('Service: addCartItem success');
    return response.data;
  } catch (error) {
    logger.error(`Service: addCartItem failed - ${error.message}`);
    throw error;
  }
};

export const updateCartItem = async (req) => {
  logger.info(`Service: updateCartItem called for item ${req.params.id}`);
  try {
    const userId = parseInt(req.user?.sub || req.user?.userId, 10);

    const cartData = {
      user_id:    userId,
      product_id: parseInt(req.body.product_id, 10),
      quantity:   parseInt(req.body.quantity, 10),
    };

    const response = await cartServiceInstance.put(`/${req.params.id}`, cartData, {
      headers: {
        Authorization:        req.headers.authorization,
        [HEADERS.USER_ID]:    String(userId),
        [HEADERS.USER_GROUP]: req.headers[HEADERS.USER_GROUP],
      },
    });

    logger.info('Service: updateCartItem success');
    return response.data;
  } catch (error) {
    logger.error(`Service: updateCartItem failed - ${error.message}`);
    throw error;
  }
};

export const deleteCartItem = async (req) => {
  logger.info(`Service: deleteCartItem called for item ${req.params.id}`);
  try {
    const userId = parseInt(req.user?.sub || req.user?.userId, 10);

    const response = await cartServiceInstance.delete(`/${req.params.id}`, {
      headers: {
        Authorization:        req.headers.authorization,
        [HEADERS.USER_ID]:    String(userId),
        [HEADERS.USER_GROUP]: req.headers[HEADERS.USER_GROUP],
      },
    });

    logger.info('Service: deleteCartItem success');
    return response.data;
  } catch (error) {
    logger.error(`Service: deleteCartItem failed - ${error.message}`);
    throw error;
  }
};

export const getCartByUserId = async (req) => {
  logger.info('Service: getCartByUserId called');
  try {
    const userId = parseInt(req.params.userId, 10);

    const response = await cartServiceInstance.get(`/user/${userId}`, {
      headers: {
        Authorization:        req.headers.authorization,
        [HEADERS.USER_ID]:    String(userId),
        [HEADERS.USER_GROUP]: req.headers[HEADERS.USER_GROUP],
      },
    });

    logger.info('Service: getCartByUserId success');
    return response.data;
  } catch (error) {
    logger.error(`Service: getCartByUserId failed - ${error.message}`);
    throw error;
  }
};