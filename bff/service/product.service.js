import productServiceInstance from "../utils/productServiceInstance.utils.js";
import { HEADERS } from "../constants/headers.js";
import logger from "../utils/logger.utils.js";
 
export const getProducts = async (req) => {
  logger.info("Service: getProducts called");
  try {
    const response = await productServiceInstance.get("/", {
      params: req.query,
      headers: {
        [HEADERS.USER_ID]:    req.headers[HEADERS.USER_ID],
        [HEADERS.USER_GROUP]: req.headers[HEADERS.USER_GROUP],
      },
    });
    logger.info("Service: getProducts success");
    return response.data;
  } catch (error) {
    logger.error(`Service: getProducts failed - ${error.message}`);
    throw error;
  }
};
 
export const createProduct = async (req) => {
  logger.info("Service: createProduct called");
  try {
    const response = await productServiceInstance.post("/", req.body, {
      headers: {
        [HEADERS.USER_ID]:    req.headers[HEADERS.USER_ID],
        [HEADERS.USER_GROUP]: req.headers[HEADERS.USER_GROUP],
      },
    });
    logger.info("Service: createProduct success");
    return response.data;
  } catch (error) {
    logger.error(`Service: createProduct failed - ${error.message}`);
    throw error;
  }
};
 
export const getCategories = async (req) => {
  logger.info("Service: getCategories called");
  try {
    const response = await productServiceInstance.get("/categories", {
      headers: {
        'Authorization':      req.headers.authorization,
        [HEADERS.USER_ID]:    req.headers[HEADERS.USER_ID],
        [HEADERS.USER_GROUP]: req.headers[HEADERS.USER_GROUP],
      },
    });
    logger.info("Service: getCategories success", response.data);
    return response.data?.data || response.data || [];
  } catch (error) {
    logger.error(`Service: getCategories failed - ${error.message}`);
    throw error;
  }
};
 
export const getProduct = async (req) => {
  logger.info(`Service: getProduct called with ID ${req.params.id}`);
  try {
    const response = await productServiceInstance.get(`/${req.params.id}`, {
      headers: {
        [HEADERS.USER_ID]:    req.headers[HEADERS.USER_ID],
        [HEADERS.USER_GROUP]: req.headers[HEADERS.USER_GROUP],
      },
    });
    const product = response.data;
 
    // supplierId is just an ID reference — return it as-is.
    // If you later build a supplier service, do the lookup here.
    logger.info(`Service: getProduct success for ID ${req.params.id}`);
    return product;
  } catch (error) {
    logger.error(`Service: getProduct failed for ID ${req.params.id} - ${error.message}`);
    throw error;
  }
};
 
export const updateProduct = async (req) => {
  logger.info(`Service: updateProduct called with ID ${req.params.id}`);
  try {
    const response = await productServiceInstance.put(
      `/${req.params.id}`,
      req.body,
      {
        headers: {
          [HEADERS.USER_ID]:    req.headers[HEADERS.USER_ID],
          [HEADERS.USER_GROUP]: req.headers[HEADERS.USER_GROUP],
        },
      }
    );
    logger.info(`Service: updateProduct success for ID ${req.params.id}`);
    return response.data;
  } catch (error) {
    logger.error(`Service: updateProduct failed for ID ${req.params.id} - ${error.message}`);
    throw error;
  }
};
 
export const updateProductStatus = async (req) => {
  logger.info(`Service: updateProductStatus called with ID ${req.params.id}`);
  try {
    const response = await productServiceInstance.patch(
      `/${req.params.id}`,
      req.body,
      {
        headers: {
          [HEADERS.USER_ID]:    req.headers[HEADERS.USER_ID],
          [HEADERS.USER_GROUP]: req.headers[HEADERS.USER_GROUP],
        },
      }
    );
    logger.info(`Service: updateProductStatus success for ID ${req.params.id}`);
    return response.data;
  } catch (error) {
    logger.error(`Service: updateProductStatus failed for ID ${req.params.id} - ${error.message}`);
    throw error;
  }
};
 
export const deleteProduct = async (req) => {
  logger.info(`Service: deleteProduct called with ID ${req.params.id}`);
  try {
    const response = await productServiceInstance.delete(`/${req.params.id}`, {
      headers: {
        [HEADERS.USER_ID]:    req.headers[HEADERS.USER_ID],
        [HEADERS.USER_GROUP]: req.headers[HEADERS.USER_GROUP],
      },
    });
    logger.info(`Service: deleteProduct success for ID ${req.params.id}`);
    return response.data;
  } catch (error) {
    logger.error(`Service: deleteProduct failed for ID ${req.params.id} - ${error.message}`);
    throw error;
  }
};