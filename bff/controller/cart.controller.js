import logger from "../utils/logger.utils.js";
import * as cartService from "../service/cart.service.js";

export const getCartItems = async (req, res, next) => {
  logger.info("Controller: getCartItems called");
  try {
    const data = await cartService.getCartItems(req);
    logger.info("Controller: getCartItems success");
    res.status(200).json(data);
  } catch (err) {
    logger.error(`Controller: getCartItems failed - ${err.message}`);
    next(err);
  }
};

export const addCartItem = async (req, res, next) => {
  logger.info("Controller: addCartItem called");
  try {
    const data = await cartService.addCartItem(req);
    logger.info("Controller: addCartItem success");
    res.status(201).json(data);
  } catch (err) {
    logger.error(`Controller: addCartItem failed - ${err.message}`);
    next(err);
  }
};

export const updateCartItem = async (req, res, next) => {
  logger.info(`Controller: updateCartItem called with cartItemId ${req.params.id}`);
  try {
    const data = await cartService.updateCartItem(req);
    logger.info(`Controller: updateCartItem success for cartItemId ${req.params.id}`);
    res.status(200).json(data);
  } catch (err) {
    logger.error(`Controller: updateCartItem failed for cartItemId ${req.params.id} - ${err.message}`);
    next(err);
  }
};

export const deleteCartItem = async (req, res, next) => {
  logger.info(`Controller: deleteCartItem called with cartItemId ${req.params.id}`);
  try {
    const data = await cartService.deleteCartItem(req);
    logger.info(`Controller: deleteCartItem success for cartItemId ${req.params.id}`);
    res.status(200).json(data);
  } catch (err) {
    logger.error(`Controller: deleteCartItem failed for cartItemId ${req.params.id} - ${err.message}`);
    next(err);
  }
};

export const getCartByUserId = async (req, res, next) => {
  logger.info(`Controller: getCartByUserId called for userId ${req.params.userId}`);
  try {
    const data = await cartService.getCartByUserId(req);
    logger.info(`Controller: getCartByUserId success for userId ${req.params.userId}`);
    res.status(200).json(data);
  } catch (err) {
    logger.error(`Controller: getCartByUserId failed for userId ${req.params.userId} - ${err.message}`);
    next(err);
  }
};