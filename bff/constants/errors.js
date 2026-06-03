export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER: 500
};

export const ERROR_CODES = {
  CART_SERVICE: {
    NOT_FOUND: 'CART_SERVICE_404',
    BAD_REQUEST: 'CART_SERVICE_400',
    INTERNAL_ERROR: 'CART_SERVICE_500',
    DEFAULT: 'CART_SERVICE_ERROR'
  },
  PRODUCT_SERVICE: {
    NOT_FOUND: 'PRODUCT_SERVICE_404',
    BAD_REQUEST: 'PRODUCT_SERVICE_400',
    INTERNAL_ERROR: 'PRODUCT_SERVICE_500',
    DEFAULT: 'PRODUCT_SERVICE_ERROR'
  },
  USER_SERVICE: {
    NOT_FOUND: 'USER_SERVICE_404',
    BAD_REQUEST: 'USER_SERVICE_400',
    UNAUTHORIZED: 'USER_SERVICE_401',
    INTERNAL_ERROR: 'USER_SERVICE_500',
    DEFAULT: 'USER_SERVICE_ERROR'
  },
  INTERNAL_SERVER: 'INTERNAL_SERVER_ERROR'
};

export const ERROR_MESSAGES = {
  NOT_FOUND: 'Resource not found',
  BAD_REQUEST: 'Bad request',
  INTERNAL_ERROR: 'Internal server error',
  CART_SERVICE_404: 'Cart service resource not found',
  CART_SERVICE_400: 'Bad request to cart service',
  CART_SERVICE_500: 'Internal error in cart service',
  CART_SERVICE_ERROR: 'Cart Service Error',
  PRODUCT_SERVICE_404: 'Product service resource not found',
  PRODUCT_SERVICE_400: 'Bad request to product service', 
  PRODUCT_SERVICE_500: 'Internal error in product service',
  PRODUCT_SERVICE_ERROR: 'Product Service Error',
  USER_SERVICE_404: 'User service resource not found',
  USER_SERVICE_400: 'Bad request to user service',
  USER_SERVICE_401: 'Unauthorized access to user service',
  USER_SERVICE_500: 'Internal error in user service',
  USER_SERVICE_ERROR: 'User Service Error'
};