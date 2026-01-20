/**
 * Acme Analytics - Interactive JavaScript
 * Handles all interactive elements across the website
 */

document.addEventListener('DOMContentLoaded', function() {
  // Mobile Menu Toggle
  initMobileMenu();

  // Newsletter/Demo Modal
  initModals();

  // FAQ Accordions
  initFAQs();

  // Pricing Toggle (Monthly/Annual)
  initPricingToggle();

  // Product Page Tabs and Filters
  initProductTabs();
  initProductFilters();
  initProductDetailTabs();

  // Blog Category Filters
  initBlogFilters();

  // Settings Page
  initSettingsTabs();
  initToggleSwitches();
  initRefreshSlider();

  // Form Submissions
  initForms();

  // Header scroll effect
  initScrollEffects();
});

/**
 * Mobile Menu
 */
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', function() {
      mobileMenu.classList.toggle('hidden');
    });
  }
}

/**
 * Modal functionality
 */
function initModals() {
  const demoBtn = document.getElementById('demo-btn');
  const modal = document.getElementById('newsletter-modal');
  const closeModal = document.getElementById('close-modal');
  const demoForm = document.getElementById('demo-form');

  if (demoBtn && modal) {
    demoBtn.addEventListener('click', function() {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    });
  }

  if (closeModal && modal) {
    closeModal.addEventListener('click', function() {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });

    // Close on backdrop click
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    });
  }

  if (demoForm) {
    demoForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you! We will contact you soon to schedule a demo.');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
      demoForm.reset();
    });
  }
}

/**
 * FAQ Accordions
 */
function initFAQs() {
  const faqToggles = document.querySelectorAll('.faq-toggle');

  faqToggles.forEach(function(toggle) {
    toggle.addEventListener('click', function() {
      const content = this.nextElementSibling;
      const isOpen = !content.classList.contains('hidden');

      // Close all other FAQs
      faqToggles.forEach(function(otherToggle) {
        const otherContent = otherToggle.nextElementSibling;
        if (otherToggle !== toggle && otherContent) {
          otherContent.classList.add('hidden');
          otherToggle.classList.remove('open');
        }
      });

      // Toggle current FAQ
      if (content) {
        content.classList.toggle('hidden');
        this.classList.toggle('open');
      }
    });
  });
}

/**
 * Pricing Toggle (Monthly/Annual)
 */
function initPricingToggle() {
  const billingToggle = document.getElementById('billing-toggle');
  const toggleDot = document.getElementById('toggle-dot');
  const monthlyLabel = document.getElementById('monthly-label');
  const annualLabel = document.getElementById('annual-label');
  const starterPrice = document.getElementById('starter-price');
  const proPrice = document.getElementById('pro-price');

  if (billingToggle) {
    let isAnnual = false;

    billingToggle.addEventListener('click', function() {
      isAnnual = !isAnnual;

      if (isAnnual) {
        billingToggle.classList.add('bg-primary-600');
        billingToggle.classList.remove('bg-gray-200');
        toggleDot.style.transform = 'translateX(24px)';
        monthlyLabel.classList.remove('text-gray-900');
        monthlyLabel.classList.add('text-gray-500');
        annualLabel.classList.remove('text-gray-500');
        annualLabel.classList.add('text-gray-900');

        // Update prices (20% discount)
        if (starterPrice) starterPrice.textContent = '23';
        if (proPrice) proPrice.textContent = '79';
      } else {
        billingToggle.classList.remove('bg-primary-600');
        billingToggle.classList.add('bg-gray-200');
        toggleDot.style.transform = 'translateX(0)';
        monthlyLabel.classList.add('text-gray-900');
        monthlyLabel.classList.remove('text-gray-500');
        annualLabel.classList.add('text-gray-500');
        annualLabel.classList.remove('text-gray-900');

        // Reset to monthly prices
        if (starterPrice) starterPrice.textContent = '29';
        if (proPrice) proPrice.textContent = '99';
      }
    });
  }
}

/**
 * Product Page Category Tabs
 */
function initProductTabs() {
  const tabs = document.querySelectorAll('.product-tab');
  const cards = document.querySelectorAll('.product-card');
  const countEl = document.getElementById('product-count');

  tabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
      const category = this.dataset.tab;

      // Update active tab
      tabs.forEach(function(t) {
        t.classList.remove('active', 'bg-primary-600', 'text-white');
        t.classList.add('bg-white', 'text-gray-600');
      });
      this.classList.add('active', 'bg-primary-600', 'text-white');
      this.classList.remove('bg-white', 'text-gray-600');

      // Filter cards
      let visibleCount = 0;
      cards.forEach(function(card) {
        if (category === 'all' || card.dataset.category === category) {
          card.style.display = '';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      // Update count
      if (countEl) {
        countEl.textContent = visibleCount;
      }
    });
  });
}

/**
 * Product Page Sort Dropdown
 */
function initProductFilters() {
  const sortDropdown = document.getElementById('sort-dropdown');

  if (sortDropdown) {
    sortDropdown.addEventListener('change', function() {
      // In a real implementation, this would sort the product cards
      console.log('Sort by:', this.value);
    });
  }
}

/**
 * Product Detail Tabs
 */
function initProductDetailTabs() {
  const detailTabs = document.querySelectorAll('.detail-tab');
  const detailContents = document.querySelectorAll('.detail-content');

  detailTabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
      const targetId = 'detail-' + this.dataset.detail;

      // Update active tab
      detailTabs.forEach(function(t) {
        t.classList.remove('active', 'border-primary-600', 'text-primary-600');
        t.classList.add('border-transparent', 'text-gray-500');
      });
      this.classList.add('active', 'border-primary-600', 'text-primary-600');
      this.classList.remove('border-transparent', 'text-gray-500');

      // Show corresponding content
      detailContents.forEach(function(content) {
        if (content.id === targetId) {
          content.classList.remove('hidden');
        } else {
          content.classList.add('hidden');
        }
      });
    });
  });
}

/**
 * Blog Category Filters
 */
function initBlogFilters() {
  const filters = document.querySelectorAll('.blog-filter');
  const cards = document.querySelectorAll('.blog-card');

  filters.forEach(function(filter) {
    filter.addEventListener('click', function() {
      const category = this.dataset.category;

      // Update active filter
      filters.forEach(function(f) {
        f.classList.remove('active', 'bg-primary-600', 'text-white');
        f.classList.add('bg-white', 'text-gray-600');
      });
      this.classList.add('active', 'bg-primary-600', 'text-white');
      this.classList.remove('bg-white', 'text-gray-600');

      // Filter cards
      cards.forEach(function(card) {
        if (category === 'all' || card.dataset.category === category) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/**
 * Settings Page Tabs
 */
function initSettingsTabs() {
  const tabs = document.querySelectorAll('.settings-tab');
  const contents = document.querySelectorAll('.settings-content');

  tabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
      const targetId = 'tab-' + this.dataset.tab;

      // Update active tab
      tabs.forEach(function(t) {
        t.classList.remove('active', 'border-primary-600', 'text-primary-600');
        t.classList.add('border-transparent', 'text-gray-500');
      });
      this.classList.add('active', 'border-primary-600', 'text-primary-600');
      this.classList.remove('border-transparent', 'text-gray-500');

      // Show corresponding content
      contents.forEach(function(content) {
        if (content.id === targetId) {
          content.classList.remove('hidden');
        } else {
          content.classList.add('hidden');
        }
      });
    });
  });
}

/**
 * Toggle Switches
 */
function initToggleSwitches() {
  const toggles = document.querySelectorAll('.toggle-switch');

  toggles.forEach(function(toggle) {
    toggle.addEventListener('click', function() {
      this.classList.toggle('active');
      const setting = this.dataset.setting;
      const isActive = this.classList.contains('active');
      console.log('Setting', setting, 'is now', isActive ? 'enabled' : 'disabled');
    });
  });
}

/**
 * Refresh Rate Slider
 */
function initRefreshSlider() {
  const slider = document.getElementById('refresh-slider');
  const valueDisplay = document.getElementById('refresh-value');

  if (slider && valueDisplay) {
    slider.addEventListener('input', function() {
      valueDisplay.textContent = this.value + ' sec';
    });
  }
}

/**
 * Form Submissions
 */
function initForms() {
  // Contact Form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for your message! We will get back to you soon.');
      contactForm.reset();
    });
  }

  // Newsletter Form
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for subscribing to our newsletter!');
      newsletterForm.reset();
    });
  }
}

/**
 * Scroll Effects
 */
function initScrollEffects() {
  const header = document.querySelector('header');

  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 10) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }
}

/**
 * Utility: Close modal on Escape key
 */
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    const modal = document.getElementById('newsletter-modal');
    if (modal && modal.classList.contains('flex')) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  }
});
