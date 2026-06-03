/*import logger from '../utils/logger.utils.js';
import { HTTP_STATUS } from '../constants/errors.js';
import { HEADERS } from '../constants/headers.js';
 
const authMiddleware = {
 
  // 🔓 TEMPORARY AUTH BYPASS — replace with real Cognito validation when access is restored
  validateToken: (req, res, next) => {
    try {
      logger.warn('⚠️ AUTH BYPASS ACTIVE - skipping token validation');
 
      // Inject a dummy user so the rest of the app still works
      req.user = {
        token:    'dummy-token',
        userId:   '1',
        sub:      '1',
        username: 'test-user',
        role:     'admin',
        exp:      null,
        iat:      null,
      };
 
      // Ensure downstream services receive required headers even if client didn't send them
      if (!req.headers[HEADERS.USER_ID]) {
        req.headers[HEADERS.USER_ID] = req.user.sub;
      }
 
      if (!req.headers[HEADERS.USER_GROUP]) {
        req.headers[HEADERS.USER_GROUP] = req.user.role;
      }
 
      if (!req.headers['authorization']) {
        req.headers['authorization'] = `Bearer ${req.user.token}`;
      }
 
      return next();
    } catch (error) {
      logger.error('Error in auth bypass:', error);
      return res.status(HTTP_STATUS.INTERNAL_SERVER).json({
        message: 'Auth bypass failed',
      });
    }
  },
 
  checkRole: (roles) => {
    return (req, res, next) => {
      try {
        const userRole = req.user?.role;
 
        if (!userRole || !roles.includes(userRole)) {
          return res.status(HTTP_STATUS.FORBIDDEN).json({
            message: `Access denied. Required roles: ${roles.join(', ')}`,
          });
        }
 
        next();
      } catch (error) {
        logger.error('Error in role checking:', error);
        return res.status(HTTP_STATUS.INTERNAL_SERVER).json({
          message: 'Role validation failed',
        });
      }
    };
  },
};
 
export default authMiddleware;*/
import logger from '../utils/logger.utils.js';
import { HTTP_STATUS } from '../constants/errors.js';
import { HEADERS } from '../constants/headers.js';

const authMiddleware = {
  // Temporary auth bypass for local development
  validateToken: (req, res, next) => {
    try {
      logger.warn('⚠️ AUTH BYPASS ACTIVE - skipping token validation');

      // Use a real numeric user id that exists in downstream services
      const dummyUser = {
        token: 'dummy-token',
        userId: '1',
        sub: '1',
        username: 'test-user',
        role: 'admin',
        exp: null,
        iat: null,
      };

      req.user = dummyUser;

      // Inject headers expected by downstream services
      req.headers[HEADERS.USER_ID] =
        req.headers[HEADERS.USER_ID] || dummyUser.sub;

      req.headers[HEADERS.USER_GROUP] =
        req.headers[HEADERS.USER_GROUP] || dummyUser.role;

      req.headers.authorization =
        req.headers.authorization || `Bearer ${dummyUser.token}`;

      return next();
    } catch (error) {
      logger.error('Error in auth bypass:', error);

      return res.status(HTTP_STATUS.INTERNAL_SERVER).json({
        message: 'Auth bypass failed',
      });
    }
  },

  checkRole: (roles) => {
    return (req, res, next) => {
      try {
        const userRole = req.user?.role;

        if (!userRole || !roles.includes(userRole)) {
          return res.status(HTTP_STATUS.FORBIDDEN).json({
            message: `Access denied. Required roles: ${roles.join(', ')}`,
          });
        }

        return next();
      } catch (error) {
        logger.error('Error in role checking:', error);

        return res.status(HTTP_STATUS.INTERNAL_SERVER).json({
          message: 'Role validation failed',
        });
      }
    };
  },
};

export default authMiddleware;