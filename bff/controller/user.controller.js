import userService from '../service/user.service.js';
import logger from '../utils/logger.utils.js';
import { HTTP_STATUS, ERROR_CODES, ERROR_MESSAGES } from '../constants/errors.js';

class UserController {
  async getUserByEmail(req, res) {
    try {
      const { email } = req.params;
      const authToken = req.headers.authorization;
      
      logger.info(`Getting user by email request received for: ${email}`);
      
      const userData = await userService.getUserByEmail(email, authToken);
      
      logger.info('User retrieved by email successfully');
      res.status(HTTP_STATUS.OK).json({
        message: 'User retrieved successfully',
        data: userData
      });
    } catch (error) {
      logger.error('Error getting user by email:', error);
      res.status(error.status || HTTP_STATUS.INTERNAL_SERVER)
         .json({ 
             error: error.code || ERROR_CODES.USER_SERVICE.DEFAULT,
             message: error.message || ERROR_MESSAGES.USER_SERVICE_ERROR
         });
    }
  }

  async createUser(req, res) {
    try {
      logger.info('Creating user request received');
      
      const userData = await userService.createUser(req.body);
      
      logger.info('User created successfully');
      res.status(HTTP_STATUS.CREATED).json({
        message: 'User created successfully',
        data: userData
      });
    } catch (error) {
      logger.error('Error creating user:', error);
      res.status(error.status || HTTP_STATUS.INTERNAL_SERVER)
         .json({ 
             error: error.code || ERROR_CODES.USER_SERVICE.DEFAULT,
             message: error.message || ERROR_MESSAGES.USER_SERVICE_ERROR
         });
    }
  }

  async updateLastLogin(req, res) {
    try {
      const { email } = req.params;
      const authToken = req.headers.authorization;
      
      logger.info(`Updating last login request received for: ${email}`);
      
      const userData = await userService.updateLastLogin(email, authToken);
      
      logger.info('Last login updated successfully');
      res.status(HTTP_STATUS.OK).json({
        message: 'Last login updated successfully',
        data: userData
      });
    } catch (error) {
      logger.error('Error updating last login:', error);
      res.status(error.status || HTTP_STATUS.INTERNAL_SERVER)
         .json({ 
             error: error.code || ERROR_CODES.USER_SERVICE.DEFAULT,
             message: error.message || ERROR_MESSAGES.USER_SERVICE_ERROR
         });
    }
  }
}

export default new UserController();