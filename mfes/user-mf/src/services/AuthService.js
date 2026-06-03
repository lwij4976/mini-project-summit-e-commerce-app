import axios from 'axios';
import { BehaviorSubject } from 'rxjs';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';
const currentUserSubject = new BehaviorSubject(JSON.parse(localStorage.getItem('currentUser')));

export const authService = {
  currentUser: currentUserSubject.asObservable(),
  get currentUserValue() {
    return currentUserSubject.value;
  },

  async login(username, password) {
    try {
      const response = await axios.post(`${API_URL}/auth/signin`, { username, password });
      const { data } = response.data;
      
      if (data.AuthenticationResult) {
        const user = {
          username,
          token: data.AuthenticationResult.AccessToken,
          refreshToken: data.AuthenticationResult.RefreshToken,
        };
        localStorage.setItem('currentUser', JSON.stringify(user));
        currentUserSubject.next(user);
      }
      
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  async register(username, email, password, attributes = {}) {
    try {
      const response = await axios.post(`${API_URL}/auth/signup`, {
        username,
        email,
        password,
        attributes,
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  async verifyEmail(username, code) {
    try {
      const response = await axios.post(`${API_URL}/auth/verify-email`, {
        username,
        code,
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  async forgotPassword(username) {
    try {
      const response = await axios.post(`${API_URL}/auth/forgot-password`, {
        username,
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  async resetPassword(username, code, newPassword) {
    try {
      const response = await axios.post(`${API_URL}/auth/confirm-forgot-password`, {
        username,
        code,
        newPassword,
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  logout() {
    localStorage.removeItem('currentUser');
    currentUserSubject.next(null);
  },
};