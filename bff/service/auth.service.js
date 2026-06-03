import config from '../config/config.js';
import logger from '../utils/logger.utils.js';

const COGNITO_URL = `https://cognito-idp.${config.aws.region}.amazonaws.com/`;

// Helper to call Cognito's public JSON API
const cognitoRequest = async (target, body) => {
  const response = await fetch(COGNITO_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-amz-json-1.1',
      'X-Amz-Target': target,
    },
    body: JSON.stringify(body),
  });

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.message || data.__type || 'Cognito request failed');
    error.code = data.__type;
    throw error;
  }

  return data;
};

class AuthService {
  constructor() {
    this.clientId   = config.aws.clientId;
    this.userPoolId = config.aws.userPoolId;
  }

  async signUp(username, password, email, attributes = {}) {
    logger.info(`AuthService: signUp called for ${email}`);

    const userAttributes = [
      { Name: 'email', Value: email },
      ...Object.entries(attributes)
        .filter(([key]) => key !== 'role')
        .map(([key, value]) => ({
          Name:  key.startsWith('custom:') ? key : `custom:${key}`,
          Value: value,
        })),
    ];

    return cognitoRequest('AWSCognitoIdentityProviderService.SignUp', {
      ClientId:        this.clientId,
      Username:        username,
      Password:        password,
      UserAttributes:  userAttributes,
    });
  }

  async signIn(username, password) {
    logger.info(`AuthService: signIn called for ${username}`);

    return cognitoRequest('AWSCognitoIdentityProviderService.InitiateAuth', {
      AuthFlow:       'USER_PASSWORD_AUTH',
      ClientId:       this.clientId,
      AuthParameters: {
        USERNAME: username,
        PASSWORD: password,
      },
    });
  }

  async verifyEmail(username, code) {
    logger.info(`AuthService: verifyEmail called for ${username}`);

    return cognitoRequest('AWSCognitoIdentityProviderService.ConfirmSignUp', {
      ClientId:         this.clientId,
      Username:         username,
      ConfirmationCode: code,
    });
  }

  async refreshToken(refreshToken) {
    logger.info('AuthService: refreshToken called');

    return cognitoRequest('AWSCognitoIdentityProviderService.InitiateAuth', {
      AuthFlow:       'REFRESH_TOKEN_AUTH',
      ClientId:       this.clientId,
      AuthParameters: {
        REFRESH_TOKEN: refreshToken,
      },
    });
  }

  async forgotPassword(username) {
    logger.info(`AuthService: forgotPassword called for ${username}`);

    return cognitoRequest('AWSCognitoIdentityProviderService.ForgotPassword', {
      ClientId: this.clientId,
      Username: username,
    });
  }

  async confirmForgotPassword(username, code, newPassword) {
    logger.info(`AuthService: confirmForgotPassword called for ${username}`);

    return cognitoRequest('AWSCognitoIdentityProviderService.ConfirmForgotPassword', {
      ClientId:         this.clientId,
      Username:         username,
      ConfirmationCode: code,
      Password:         newPassword,
    });
  }
}

export default new AuthService();