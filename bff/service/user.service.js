import userServiceInstance from '../utils/userServiceInstance.utils.js';
import logger from '../utils/logger.utils.js';
 
class UserService {
  // NOTE: Ensure USER_SERVICE_URL in your .env does NOT end with /users.
  // This service appends /users itself. Correct format: http://localhost:PORT
  // Wrong format: http://localhost:PORT/users  ← causes double /users/users/
 
  async getUserByEmail(email, authToken) {
    try {
      logger.info(`Getting user by email: ${email}`);
 
      const response = await userServiceInstance.get(
        `/users/${encodeURIComponent(email)}`,
        {
          headers: {
            'Authorization': authToken,
          },
        }
      );
 
      logger.info('User retrieved by email successfully');
      return response.data;
    } catch (error) {
      logger.error(`Error getting user by email ${email}:`, error.response?.data || error.message);
      throw error;
    }
  }
 
  async createUser(userData) {
    try {
      logger.info(`USER SERVICE BASE URL: ${userServiceInstance.defaults.baseURL}`);
      logger.info(`FULL CREATE USER URL: ${userServiceInstance.defaults.baseURL}/users`);

      logger.info('Creating user request sent to user service');
 
      const response = await userServiceInstance.post('/users', userData);
 
      logger.info('User created successfully in user service');
      return response.data;
    } catch (error) {
      logger.error('Error creating user:', error.response?.data || error.message);
      throw error;
    }
  }
 
  async createUserWithCognito(email, cognitoId, role, name, userDetails = {}) {
    try {
      logger.info(`Creating user in database for email: ${email}`);
 
      const userData = {
        email,
        cognitoId,
        role:  role || 'customer',
        name:  name || email.split('@')[0],
        ...userDetails,
      };
 
      const response = await userServiceInstance.post('/users', userData);
 
      logger.info('User created successfully in database');
      return response.data;
    } catch (error) {
      logger.error('Error creating user in database:', error.response?.data || error.message);
      // Return null so auth controller can warn client without hard failing
      return null;
    }
  }
 
  async updateLastLogin(email, authToken) {
    try {
      logger.info(`Updating last login for user: ${email}`);
 
      const response = await userServiceInstance.put(
        `/users/${encodeURIComponent(email)}/login`,
        {},
        {
          headers: {
            'Authorization': authToken,
          },
        }
      );
 
      logger.info('Last login updated successfully');
      return response.data;
    } catch (error) {
      logger.error(`Error updating last login for user ${email}:`, error.response?.data || error.message);
      throw error;
    }
  }
}
 
export default new UserService();