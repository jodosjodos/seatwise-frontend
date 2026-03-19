/**
 * Example Authentication Service to demonstrate business logic separation.
 */

import { userApi } from '@/apis/example.api';

export const authService = {
  /**
   * Logs a user in and sets up their session.
   */
  async login(email: string, _password: string): Promise<boolean> {
    try {
      // Logic for authentication, e.g., posting to /api/auth/login
      console.log(`Authenticating ${email}...`);
      
      // Simulate API call to fetch profile
      const user = await userApi.getProfile();
      console.log('Logged in as:', user.name);

      // E.g., store token in local storage or cookies
      localStorage.setItem('auth_token', 'mock_token_123');

      return true;
    } catch (error) {
      console.error('Login failed', error);
      return false;
    }
  },

  /**
   * Logs the current user out.
   */
  logout() {
    localStorage.removeItem('auth_token');
    // E.g., clear session cookies, redirect to login
  },
};
