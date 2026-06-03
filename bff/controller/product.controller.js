import logger from "../utils/logger.utils.js";
import * as productService from "../service/product.service.js";

export const getProducts = async (req, res, next) => {
  try {
    const data = await productService.getProducts(req);
    res.status(200).json(data);
  } catch (err) {
    logger.error(`Error in getProducts: ${err.message}`);
    next(err);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const data = await productService.createProduct(req);
    res.status(201).json(data);
  } catch (err) {
    logger.error(`Error in createProduct: ${err.message}`);
    next(err);
  }
};

export const getCategories = async (req, res, next) => {
  try {
    const data = await productService.getCategories(req);
    res.status(200).json(data);
  } catch (err) {
    logger.error(`Error in getCategories: ${err.message}`);
    next(err);
  }
};

export const getProduct = async (req, res, next) => {
  try {
    const data = await productService.getProduct(req);
    res.status(200).json(data);
  } catch (err) {
    logger.error(`Error in getProduct: ${err.message}`);
    next(err);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const data = await productService.updateProduct(req);
    res.status(200).json(data);
  } catch (err) {
    logger.error(`Error in updateProduct: ${err.message}`);
    next(err);
  }
};

export const updateProductStatus = async (req, res, next) => {
  try {
    const data = await productService.updateProductStatus(req);
    res.status(200).json(data);
  } catch (err) {
    logger.error(`Error in updateProductStatus: ${err.message}`);
    next(err);
  }
};

export const deleteProduct = async (req, res, next) => {
  logger.info("Controller: deleteProduct");
  try {
    const data = await productService.deleteProduct(req);
    res.status(200).json(data);
  } catch (err) {
    logger.error(`Error in deleteProduct: ${err.message}`);
    next(err);
  }
};