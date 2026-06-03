import axios from 'axios';
import errorHandler from './error.utils.js';
import config from '../config/config.js';
import logger from './logger.utils.js';
import { ERROR_CODES, ERROR_MESSAGES, HTTP_STATUS } from '../constants/errors.js';
 
const userServiceInstance = axios.create({
  baseURL: config.USER_SERVICE_URL,
});
 
userServiceInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    logger.error(`Error in User Service: ${error.message}`);
 
    if (error.response) {
      const { status, data } = error.response;
      let errorMessage;
      let errorCode;
 
      switch (status) {
        case HTTP_STATUS.NOT_FOUND:
          errorMessage = data?.errorMessage || ERROR_MESSAGES.USER_SERVICE_404;
          errorCode    = ERROR_CODES.USER_SERVICE.NOT_FOUND;
          break;
        case HTTP_STATUS.BAD_REQUEST:
          errorMessage = data?.errorMessage || ERROR_MESSAGES.USER_SERVICE_400;
          errorCode    = ERROR_CODES.USER_SERVICE.BAD_REQUEST;
          break;
        case HTTP_STATUS.UNAUTHORIZED:
          errorMessage = data?.errorMessage || ERROR_MESSAGES.USER_SERVICE_401;
          errorCode    = ERROR_CODES.USER_SERVICE.UNAUTHORIZED;
          break;
        case HTTP_STATUS.INTERNAL_SERVER:
          errorMessage = data?.errorMessage || ERROR_MESSAGES.USER_SERVICE_500;
          errorCode    = ERROR_CODES.USER_SERVICE.INTERNAL_ERROR;
          break;
        default:
          errorMessage = data?.errorMessage || ERROR_MESSAGES.USER_SERVICE_ERROR;
          errorCode    = ERROR_CODES.USER_SERVICE.DEFAULT;
      }
 
      return Promise.reject(errorHandler(status, errorMessage, errorCode));
    }
 
    return Promise.reject(
      errorHandler(
        HTTP_STATUS.INTERNAL_SERVER,
        error.message || ERROR_MESSAGES.INTERNAL_ERROR,
        ERROR_CODES.INTERNAL_SERVER
      )
    );
  }
);
 
export default userServiceInstance;