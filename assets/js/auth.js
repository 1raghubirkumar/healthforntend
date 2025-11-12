/**
 * Authentication Module
 * Handles login, registration, and token management
 */

window.auth = {
  apiBase: window.API_BASE_URL || 'http://localhost:4000/api/v1',
  
  /**
   * Login user
   */
  async login(email, password, role = 'patient') {
    try {
      const response = await fetch(`${this.apiBase}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      // Store token
      if (data.accessToken) {
        localStorage.setItem('accessToken', data.accessToken);
        localStorage.setItem('user', JSON.stringify(data.user));
      }

      // Redirect based on role
      const roleRoutes = {
        patient: '/patient/dashboard.html',
        doctor: '/doctor/dashboard.html',
        hospital: '/hospital/dashboard.html',
        admin: '/admin/dashboard.html',
      };

      const redirectPath = roleRoutes[data.user?.role] || roleRoutes[role] || '/';
      window.location.href = redirectPath;

      return data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  /**
   * Register patient
   */
  async registerPatient(userData) {
    try {
      const response = await fetch(`${this.apiBase}/auth/register/patient`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      return data;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  },

  /**
   * Register doctor
   */
  async registerDoctor(userData) {
    try {
      const response = await fetch(`${this.apiBase}/auth/register/doctor`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      return data;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  },

  /**
   * Register hospital
   */
  async registerHospital(userData) {
    try {
      const response = await fetch(`${this.apiBase}/auth/register/hospital`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      return data;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  },

  /**
   * Logout
   */
  async logout() {
    try {
      const token = localStorage.getItem('accessToken');
      if (token) {
        await fetch(`${this.apiBase}/auth/logout`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          credentials: 'include',
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      window.location.href = '/pages/login.html';
    }
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated() {
    return !!localStorage.getItem('accessToken');
  },

  /**
   * Get current user
   */
  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  /**
   * Get auth token
   */
  getToken() {
    return localStorage.getItem('accessToken');
  },
};

