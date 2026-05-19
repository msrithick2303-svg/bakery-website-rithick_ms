document.addEventListener('DOMContentLoaded', function() {
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealElements.forEach((element) => revealObserver.observe(element));

  const navLinks = document.querySelectorAll('.site-nav a, .hero-actions a, .btn-primary[href^="#"], .sidebar-menu a');
  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (targetId.startsWith('#')) {
        event.preventDefault();
        document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Initialize add to cart buttons
  initAddToCartButtons();
  
  // Initialize search
  initSearch();
  
  // Initialize back button on every page
  initBackButton();
  
  // Initialize sidebar
  initSidebar();
  
  // Initialize category filter
  initCategoryFilter();
  
  // Update user profile
  updateUserProfile();
});

function initSidebar() {
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const sidebarClose = document.getElementById('sidebarClose');

  const toggleSidebar = (open) => {
    if (!sidebar || !sidebarOverlay) return;
    sidebar.classList.toggle('active', open);
    sidebarOverlay.classList.toggle('active', open);
    document.body.classList.toggle('sidebar-open', open);
  };

  if (menuToggle) {
    menuToggle.addEventListener('click', () => toggleSidebar(true));
  }

  if (sidebarClose) {
    sidebarClose.addEventListener('click', () => toggleSidebar(false));
  }

  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', () => toggleSidebar(false));
  }

  const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
  sidebarLinks.forEach((link) => {
    link.addEventListener('click', () => toggleSidebar(false));
  });
}

function initBackButton() {
  const mainElement = document.querySelector('main');
  if (!mainElement) return;

  const buttonWrapper = document.createElement('div');
  buttonWrapper.className = 'back-button-container';

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'back-button';
  button.textContent = '← Back';
  button.addEventListener('click', () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = 'index.html';
    }
  });

  buttonWrapper.appendChild(button);
  mainElement.insertBefore(buttonWrapper, mainElement.firstChild);
}

// User profile functionality
function updateUserProfile() {
  const profileDiv = document.getElementById('user-profile');
  if (!profileDiv) return;

  if (isLoggedIn()) {
    const username = getCurrentUser();
    profileDiv.innerHTML = `
      <div class="profile-welcome">
        <span class="username">👤 ${username}</span>
        <a href="#" id="logout-btn" class="logout-btn">Logout</a>
      </div>
    `;
    document.getElementById('logout-btn').addEventListener('click', (e) => {
      e.preventDefault();
      logout();
      alert('Logged out successfully');
      updateUserProfile();
    });
  } else {
    profileDiv.innerHTML = `
      <div class="profile-auth">
        <a href="login.html" class="auth-link">Login</a>
        <span class="divider">|</span>
        <a href="register.html" class="auth-link">Register</a>
      </div>
    `;
  }
}

// Add to cart functionality
function initAddToCartButtons() {
  const addButtons = document.querySelectorAll('.add-to-cart-btn');
  addButtons.forEach(button => {
    button.addEventListener('click', function() {
      const productId = parseInt(this.getAttribute('data-product-id'));
      addToCart(productId, 1);
      this.textContent = '✓ Added';
      this.classList.add('added');
      setTimeout(() => {
        this.textContent = 'Add to Cart';
        this.classList.remove('added');
      }, 1500);
      alert('Item added to cart!');
    });
  });
}

// Search functionality
function initSearch() {
  const searchInputs = document.querySelectorAll('.search-bar');
  
  searchInputs.forEach(searchInput => {
    searchInput.addEventListener('input', function() {
      const searchTerm = this.value.toLowerCase();
      let gridId = this.id === 'search-featured' ? 'featured-products' : 'shop-products';
      let productGrid = document.getElementById(gridId);
      
      if (!productGrid) {
        productGrid = document.querySelector('.product-grid');
      }
      
      if (productGrid) {
        const products = productGrid.querySelectorAll('.product-card');
        let visibleCount = 0;
        
        products.forEach(product => {
          const productName = (product.getAttribute('data-name') || product.querySelector('h3').textContent).toLowerCase();
          const productCategory = product.getAttribute('data-category') || '';
          const isHiddenByCategory = product.classList.contains('hidden');
          
          // If already hidden by category filter, keep it hidden
          if (isHiddenByCategory && searchTerm === '') {
            return;
          }
          
          // Check if product matches search
          const matchesSearch = productName.includes(searchTerm) || productCategory.includes(searchTerm);
          
          if (matchesSearch || searchTerm === '') {
            product.classList.remove('hidden');
            visibleCount++;
          } else {
            product.classList.add('hidden');
          }
        });
        
        // Show "no results" message if needed
        let noResultsMsg = productGrid.parentNode.querySelector('.no-results');
        if (noResultsMsg) {
          noResultsMsg.remove();
        }
        
        if (visibleCount === 0 && searchTerm !== '') {
          const noResults = document.createElement('div');
          noResults.className = 'no-results';
          noResults.innerHTML = '<p style="text-align: center; color: var(--muted); padding: 2rem;">No products found matching your search.</p>';
          productGrid.parentNode.insertBefore(noResults, productGrid.nextSibling);
        }
      }
    });
  });
}

// Category filtering
function initCategoryFilter() {
  const categoryTabs = document.querySelectorAll('.category-tab');
  const productGrid = document.getElementById('shop-products');
  
  if (!categoryTabs.length || !productGrid) return;
  
  categoryTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const selectedCategory = this.getAttribute('data-category');
      
      // Update active tab
      categoryTabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      
      // Filter products
      const products = productGrid.querySelectorAll('.product-card');
      products.forEach(product => {
        const productCategory = product.getAttribute('data-category');
        
        if (selectedCategory === 'all' || productCategory === selectedCategory) {
          product.classList.remove('hidden');
        } else {
          product.classList.add('hidden');
        }
      });
    });
  });
}
