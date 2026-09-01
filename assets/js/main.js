/**
 * Kids Toy Store & Educational Games Shop - Main UI Script
 * Includes E-Commerce UI State (Cart, Wishlist, Quick View, Filters, Notifications)
 */

// Global State (LocalStorage Synced)
let cartState = JSON.parse(localStorage.getItem('toy_cart')) || [
  { id: 1, name: 'Wooden STEM Coding Robot', price: 49.99, qty: 1, image: 'assets/images/toys/robot.jpg', age: '6-8 Yrs' },
  { id: 2, name: '3D Solar System Magnetic Puzzle', price: 29.99, qty: 2, image: 'assets/images/toys/puzzle.jpg', age: '9-12 Yrs' }
];

let wishlistState = JSON.parse(localStorage.getItem('toy_wishlist')) || [1, 3, 5];

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  updateWishlistBadge();
  initQuantityButtons();
  initQuickViewModal();
  initProductFilters();
  initToyFinderWidget();
  initContactForm();
  initNewsletterForm();
  initBackToTopButton();
  initMobileMenuScrollLock();
});

// Update Badge Counters
function updateCartBadge() {
  const totalCount = cartState.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-badge-count').forEach(el => {
    el.textContent = totalCount;
  });
  localStorage.setItem('toy_cart', JSON.stringify(cartState));
}

function updateWishlistBadge() {
  document.querySelectorAll('.wishlist-badge-count').forEach(el => {
    el.textContent = wishlistState.length;
  });
  localStorage.setItem('toy_wishlist', JSON.stringify(wishlistState));
}

// Toast Notifications
function showToast(message, type = 'success') {
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:10px;';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  const bg = type === 'success' ? '#22c55e' : '#2563eb';
  toast.style.cssText = `background:${bg};color:#ffffff;padding:12px 20px;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,0.2);font-weight:600;font-size:0.9rem;display:flex;align-items:center;gap:10px;animation:fadeIn 0.3s ease;`;
  toast.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i> <span>${message}</span>`;
  
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Add to Cart Action
function addToCart(id, name, price, image, age = '3-5 Yrs') {
  const existing = cartState.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cartState.push({ id, name, price, qty: 1, image, age });
  }
  updateCartBadge();
  showToast(`Added "${name}" to your cart!`, 'success');
}

// Toggle Wishlist Action
function toggleWishlist(id, btnElement) {
  const index = wishlistState.indexOf(id);
  if (index > -1) {
    wishlistState.splice(index, 1);
    if (btnElement) {
      btnElement.querySelector('i').className = 'far fa-heart';
      btnElement.classList.remove('active');
    }
    showToast('Item removed from wishlist', 'info');
  } else {
    wishlistState.push(id);
    if (btnElement) {
      btnElement.querySelector('i').className = 'fas fa-heart text-danger';
      btnElement.classList.add('active');
    }
    showToast('Saved to wishlist!', 'success');
  }
  updateWishlistBadge();
}

// Quantity Controller
function initQuantityButtons() {
  document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const input = e.target.closest('.qty-control').querySelector('.qty-input');
      let val = parseInt(input.value) || 1;
      if (btn.classList.contains('qty-plus')) {
        val++;
      } else if (btn.classList.contains('qty-minus') && val > 1) {
        val--;
      }
      input.value = val;
    });
  });
}

// Quick View Modal
function initQuickViewModal() {
  const quickViewBtns = document.querySelectorAll('.btn-quick-view');
  quickViewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const name = btn.getAttribute('data-name') || 'Educational Learning Kit';
      const price = btn.getAttribute('data-price') || '$39.99';
      const image = btn.getAttribute('data-image') || 'assets/images/toys/robot.jpg';
      const age = btn.getAttribute('data-age') || '3-5 Yrs';

      const modalTitle = document.getElementById('qvModalTitle');
      const modalPrice = document.getElementById('qvModalPrice');
      const modalImg = document.getElementById('qvModalImg');
      const modalAge = document.getElementById('qvModalAge');

      if (modalTitle) modalTitle.textContent = name;
      if (modalPrice) modalPrice.textContent = price;
      if (modalImg) modalImg.src = image;
      if (modalAge) modalAge.textContent = `Recommended Age: ${age}`;

      const modalEl = document.getElementById('quickViewModal');
      if (modalEl && typeof bootstrap !== 'undefined') {
        const bsModal = new bootstrap.Modal(modalEl);
        bsModal.show();
      }
    });
  });
}

// Shop Filter Logic
function initProductFilters() {
  const agePills = document.querySelectorAll('.age-pill[data-filter-age]');
  const productCards = document.querySelectorAll('.product-filter-item');

  if (agePills.length > 0 && productCards.length > 0) {
    agePills.forEach(pill => {
      pill.addEventListener('click', () => {
        agePills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        const ageFilter = pill.getAttribute('data-filter-age');
        productCards.forEach(card => {
          const cardAge = card.getAttribute('data-age');
          if (ageFilter === 'all' || cardAge === ageFilter) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }
}

// Interactive Toy Finder Widget (Home 2)
function initToyFinderWidget() {
  const toyFinderForm = document.getElementById('toyFinderForm');
  if (toyFinderForm) {
    toyFinderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const age = document.getElementById('finderAge')?.value || 'all';
      const category = document.getElementById('finderCategory')?.value || 'all';
      showToast(`Searching toys for Age: ${age}, Category: ${category}...`, 'info');
      setTimeout(() => {
        window.location.href = `shop.html?age=${encodeURIComponent(age)}&category=${encodeURIComponent(category)}`;
      }, 1000);
    });
  }
}

// Contact Form Handler
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Thank you! Your message has been sent to our Toy Experts.', 'success');
      contactForm.reset();
    });
  }
}

// Newsletter Subscription
function initNewsletterForm() {
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('🎉 Subscribed! Enjoy 15% OFF your first toy order.', 'success');
      form.reset();
    });
  });
}

// Back to Top Button Handler
function initBackToTopButton() {
  let btn = document.getElementById('backToTopBtn');
  if (!btn) {
    btn = document.createElement('button');
    btn.id = 'backToTopBtn';
    btn.className = 'back-to-top-btn';
    btn.setAttribute('title', 'Back to Top');
    btn.setAttribute('aria-label', 'Back to Top');
    btn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    document.body.appendChild(btn);
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Toggle Password Visibility Handler
function togglePasswordVisibility(btn) {
  const inputGroup = btn.closest('.input-group');
  if (!inputGroup) return;
  const input = inputGroup.querySelector('input');
  const icon = btn.querySelector('i');
  if (input && icon) {
    if (input.type === 'password') {
      input.type = 'text';
      icon.classList.replace('fa-eye', 'fa-eye-slash');
    } else {
      input.type = 'password';
      icon.classList.replace('fa-eye-slash', 'fa-eye');
    }
  }
}

// Mobile & Tablet Navigation Menu Background Scroll Lock
function initMobileMenuScrollLock() {
  const navbarCollapse = document.getElementById('navbarMain');
  if (!navbarCollapse) return;

  const toggler = document.querySelector('.navbar-toggler[data-bs-target="#navbarMain"]') || document.querySelector('.navbar-toggler');
  const togglerIcon = toggler ? toggler.querySelector('i') : null;

  let scrollPosition = 0;
  let isLocked = false;

  // Create backdrop element if not already present
  let backdrop = document.querySelector('.navbar-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'navbar-backdrop';
    document.body.appendChild(backdrop);
  }

  // Prevent background touch scrolling
  function onTouchMove(e) {
    if (isLocked) {
      if (!navbarCollapse.contains(e.target)) {
        e.preventDefault();
      }
    }
  }

  // Prevent background mouse wheel scrolling
  function onWheel(e) {
    if (isLocked) {
      if (!navbarCollapse.contains(e.target)) {
        e.preventDefault();
      }
    }
  }

  // Lock position firmly against rogue programmatic scrolls
  function onScroll() {
    if (isLocked) {
      window.scrollTo(0, scrollPosition);
    }
  }

  // Prevent background keyboard navigation scrolling
  function onKeyDown(e) {
    if (isLocked) {
      const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];
      if (scrollKeys.includes(e.key)) {
        if (!navbarCollapse.contains(document.activeElement)) {
          e.preventDefault();
        }
      }
    }
  }

  function lockScroll() {
    if (isLocked) return;
    isLocked = true;

    // Capture the exact current scroll depth
    scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;

    // Compensate for scrollbar width to prevent horizontal layout shift on screens with visible scrollbars
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.documentElement.style.setProperty('--locked-scrollbar-width', `${scrollbarWidth}px`);
    }

    // Apply scroll lock classes
    document.documentElement.classList.add('menu-scroll-locked');
    document.body.classList.add('menu-scroll-locked');

    if (backdrop) {
      backdrop.classList.add('show');
    }

    if (togglerIcon) {
      togglerIcon.classList.remove('fa-bars');
      togglerIcon.classList.add('fa-times');
    }

    // Add event listeners with non-passive touchmove/wheel to prevent background scrolling
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScroll, { passive: false });
    window.addEventListener('keydown', onKeyDown);
  }

  function unlockScroll() {
    if (!isLocked) return;
    isLocked = false;

    // Remove lock classes & custom properties
    document.documentElement.classList.remove('menu-scroll-locked');
    document.body.classList.remove('menu-scroll-locked');
    document.documentElement.style.removeProperty('--locked-scrollbar-width');

    if (backdrop) {
      backdrop.classList.remove('show');
    }

    if (togglerIcon) {
      togglerIcon.classList.remove('fa-times');
      togglerIcon.classList.add('fa-bars');
    }

    // Remove event listeners
    window.removeEventListener('touchmove', onTouchMove);
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('keydown', onKeyDown);

    // Keep page firmly in place at the saved scroll position
    window.scrollTo({
      top: scrollPosition,
      left: 0,
      behavior: 'instant'
    });
  }

  // Trigger lock immediately when mobile/tablet menu begins opening
  navbarCollapse.addEventListener('show.bs.collapse', () => {
    if (window.innerWidth < 1200) {
      lockScroll();
    }
  });

  // Restore scroll when menu collapses
  navbarCollapse.addEventListener('hide.bs.collapse', () => {
    unlockScroll();
  });

  navbarCollapse.addEventListener('hidden.bs.collapse', () => {
    unlockScroll();
  });

  // Clicking backdrop closes menu and unlocks scroll
  if (backdrop) {
    backdrop.addEventListener('click', () => {
      if (typeof bootstrap !== 'undefined' && bootstrap.Collapse) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      } else {
        navbarCollapse.classList.remove('show');
        unlockScroll();
      }
    });
  }

  // When a menu item is selected (nav link, dropdown item, mobile action button):
  // Close menu and unlock scrolling
  const navItems = navbarCollapse.querySelectorAll(
    '.nav-link:not(.dropdown-toggle), .dropdown-item, .btn, .header-action-btn:not(.theme-toggle-btn):not(.rtl-toggle-btn)'
  );

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      if (window.innerWidth < 1200) {
        if (typeof bootstrap !== 'undefined' && bootstrap.Collapse) {
          const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
          bsCollapse.hide();
        } else {
          navbarCollapse.classList.remove('show');
          unlockScroll();
        }
      }
    });
  });

  // Responsive window resize safety: if resized to desktop viewport while open, unlock scroll
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1200 && isLocked) {
      if (typeof bootstrap !== 'undefined' && bootstrap.Collapse) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
      unlockScroll();
    }
  });
}


