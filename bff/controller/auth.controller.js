import authService from '../service/auth.service.js';
import userService from '../service/user.service.js';
import logger from '../utils/logger.utils.js';
import { HTTP_STATUS } from '../constants/errors.js';

class AuthController {
  async signUp(req, res) {
    try {
      const { username, password, email, userDetails } = req.body;
      logger.info(`Sign up request received for: ${email}`);

      const cognitoResult = await authService.signUp(username, password, email);

      // Attempt to persist user to DB — warn client if it fails
      try {
        await userService.createUserWithCognito(
          email,
          cognitoResult.UserSub,
          userDetails?.role || 'customer',
          userDetails?.name || email.split('@')[0],
          userDetails
        );
      } catch (dbError) {
        logger.error('Failed to persist user to DB after Cognito signup:', dbError);
        // Still return success for Cognito, but flag the DB issue to the client
        return res.status(HTTP_STATUS.CREATED).json({
          message: 'User registered in Cognito but profile creation failed. Please contact support.',
          data: cognitoResult,
          warning: 'Profile creation failed',
        });
      }

      res.status(HTTP_STATUS.CREATED).json({
        message: 'User registered successfully',
        data: cognitoResult,
      });
    } catch (error) {
      logger.error('Error during sign up:', error);
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        error: 'SIGNUP_ERROR',
        message: error.message || 'Failed to register user',
      });
    }
  }

  async signIn(req, res) {
    try {
      const { username, password } = req.body;
      logger.info(`Sign in request received for: ${username}`);

      const result = await authService.signIn(username, password);

      logger.info('User signed in successfully');
      res.status(HTTP_STATUS.OK).json({
        message: 'User logged in successfully',
        data: result,
      });
    } catch (error) {
      logger.error('Error during sign in:', error);
      res.status(HTTP_STATUS.UNAUTHORIZED).json({
        error: 'SIGNIN_ERROR',
        message: error.message || 'Failed to sign in',
      });
    }
  }

  async verifyEmail(req, res) {
    try {
      const { username, code } = req.body;
      logger.info(`Email verification request received for: ${username}`);

      const result = await authService.verifyEmail(username, code);

      logger.info('Email verified successfully');
      res.status(HTTP_STATUS.OK).json({
        message: 'Email verified successfully',
        data: result,
      });
    } catch (error) {
      logger.error('Error during email verification:', error);
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        error: 'VERIFICATION_ERROR',
        message: error.message || 'Failed to verify email',
      });
    }
  }

  async refreshToken(req, res) {
    try {
      const { refreshToken } = req.body;
      logger.info('Token refresh request received');

      const result = await authService.refreshToken(refreshToken);

      logger.info('Token refreshed successfully');
      res.status(HTTP_STATUS.OK).json({
        message: 'Token refreshed successfully',
        data: result,
      });
    } catch (error) {
      logger.error('Error during token refresh:', error);
      res.status(HTTP_STATUS.UNAUTHORIZED).json({
        error: 'REFRESH_ERROR',
        message: error.message || 'Failed to refresh token',
      });
    }
  }

  async forgotPassword(req, res) {
    try {
      const { username } = req.body;
      logger.info(`Forgot password request received for: ${username}`);

      const result = await authService.forgotPassword(username);

      logger.info('Password reset code sent successfully');
      res.status(HTTP_STATUS.OK).json({
        message: 'Password reset code sent successfully',
        data: result,
      });
    } catch (error) {
      logger.error('Error during forgot password:', error);
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        error: 'FORGOT_PASSWORD_ERROR',
        message: error.message || 'Failed to send password reset code',
      });
    }
  }

  async confirmForgotPassword(req, res) {
    try {
      const { username, code, newPassword } = req.body;
      logger.info(`Confirm forgot password request received for: ${username}`);

      const result = await authService.confirmForgotPassword(username, code, newPassword);

      logger.info('Password reset successfully');
      res.status(HTTP_STATUS.OK).json({
        message: 'Password reset successfully',
        data: result,
      });
    } catch (error) {
      logger.error('Error during password reset confirmation:', error);
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        error: 'CONFIRM_PASSWORD_ERROR',
        message: error.message || 'Failed to reset password',
      });
    }
  }
}

export default new AuthController();