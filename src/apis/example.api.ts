/**
 * Example API hook/service wrapper to demonstrate how to organize API calls.
 */

export interface FetchUserResponse {
  id: string;
  name: string;
  email: string;
}

export const userApi = {
  /**
   * Fetches user profile data.
   */
  async getProfile(): Promise<FetchUserResponse> {
    // In a real app, this would use fetch or axios
    // const response = await fetch('/api/user/profile');
    // return response.json();
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: '1',
          name: 'Jane Doe',
          email: 'jane@example.com',
        });
      }, 500);
    });
  },
};
