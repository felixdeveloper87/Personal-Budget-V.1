// API service for Goals
// Connected to Spring Boot backend

const API_BASE_URL = "http://localhost:8080";

// Helper function to get auth headers (similar to other services)
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };
};

class GoalsAPIService {
  constructor() {
    this.baseURL = `${API_BASE_URL}/api`;
  }

  // Helper method to make authenticated requests
  async makeRequest(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      // Handle empty responses (like DELETE)
      if (response.status === 204) {
        return null;
      }

      return await response.json();
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error);
      throw error;
    }
  }

  // Fetch all goals for the authenticated user
  async fetchGoals() {
    return this.makeRequest('/goals');
  }

  // Get active goals (not completed)
  async getActiveGoals() {
    return this.makeRequest('/goals/active');
  }

  // Get completed goals
  async getCompletedGoals() {
    return this.makeRequest('/goals/completed');
  }

  // Create a new goal
  async createGoal(goalData) {
    return this.makeRequest('/goals', {
      method: 'POST',
      body: JSON.stringify(goalData),
    });
  }

  // Update an existing goal
  async updateGoal(goalId, goalData) {
    return this.makeRequest(`/goals/${goalId}`, {
      method: 'PUT',
      body: JSON.stringify(goalData),
    });
  }

  // Update goal progress (current amount)
  async updateGoalProgress(goalId, currentAmount) {
    return this.makeRequest(`/goals/${goalId}/progress`, {
      method: 'PATCH',
      body: JSON.stringify(currentAmount),
    });
  }

  // Delete a goal
  async deleteGoal(goalId) {
    return this.makeRequest(`/goals/${goalId}`, {
      method: 'DELETE',
    });
  }
}

// Export singleton instance
export const goalsAPI = new GoalsAPIService();

// Export individual methods for easier importing
export const {
  fetchGoals,
  getActiveGoals,
  getCompletedGoals,
  createGoal,
  updateGoal,
  updateGoalProgress,
  deleteGoal,
} = goalsAPI;

export default goalsAPI;