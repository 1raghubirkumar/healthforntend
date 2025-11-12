/**
 * Main Application Logic
 * Routing and page management
 */

window.app = {
  currentPage: null,
  routes: {},

  /**
   * Initialize app
   */
  init() {
    // Check authentication
    this.checkAuth();
    
    // Setup navigation
    this.setupNavigation();
    
    // Setup page transitions
    this.setupTransitions();
  },

  /**
   * Check if user is authenticated
   */
  checkAuth() {
    const token = window.auth?.getToken();
    const user = window.auth?.getCurrentUser();
    
    if (token && user) {
      // User is logged in
      const protectedPages = ['login.html', 'register-patient.html', 'register-doctor.html', 'register-hospital.html'];
      const currentPage = window.location.pathname.split('/').pop();
      
      if (protectedPages.includes(currentPage)) {
        // Redirect to dashboard
        const roleRoutes = {
          patient: 'patient/dashboard.html',
          doctor: 'doctor/dashboard.html',
          hospital: 'hospital/dashboard.html',
          admin: 'admin/dashboard.html',
        };
        const redirectPath = roleRoutes[user.role] || 'index.html';
        window.location.href = redirectPath;
      }
    } else {
      // User is not logged in
      const protectedPages = ['patient/', 'doctor/', 'hospital/', 'admin/'];
      const currentPath = window.location.pathname;
      
      if (protectedPages.some(page => currentPath.includes(page))) {
        window.location.href = 'login.html';
      }
    }
  },

  /**
   * Setup navigation
   */
  setupNavigation() {
    // Handle logout
    document.querySelectorAll('[data-logout]').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        if (confirm('Are you sure you want to logout?')) {
          await window.auth.logout();
        }
      });
    });

    // Handle navigation links
    document.querySelectorAll('a[data-nav]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = link.getAttribute('data-nav');
        this.navigate(target);
      });
    });
  },

  /**
   * Navigate to page
   */
  navigate(path) {
    // Add transition
    document.body.style.opacity = '0';
    setTimeout(() => {
      window.location.href = path;
    }, 300);
  },

  /**
   * Setup page transitions
   */
  setupTransitions() {
    // Fade in on load
    document.body.style.opacity = '0';
    window.addEventListener('load', () => {
      document.body.style.transition = 'opacity 0.3s ease-in';
      document.body.style.opacity = '1';
    });

    // Add stagger to stagger-children
    const staggerElements = document.querySelectorAll('.stagger-children > *');
    staggerElements.forEach((el, index) => {
      el.style.animationDelay = `${index * 0.1}s`;
    });
  },

  /**
   * Show loading state
   */
  showLoading(element) {
    if (element) {
      element.style.opacity = '0.5';
      element.style.pointerEvents = 'none';
    }
  },

  /**
   * Hide loading state
   */
  hideLoading(element) {
    if (element) {
      element.style.opacity = '1';
      element.style.pointerEvents = 'auto';
    }
  },
};

// Initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => window.app.init());
} else {
  window.app.init();
}

