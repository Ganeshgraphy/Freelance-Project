import { menuItems } from './menuData.js';
import { initReservation } from './reservation.js';
import { initOrderDrawer } from './orderDrawer.js';
import { initGalleryLightbox } from './galleryLightbox.js';
import { initReviewsSlider } from './reviewsSlider.js';

document.addEventListener('DOMContentLoaded', () => {
  // Sticky Navbar on Scroll
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Hamburger Toggle
  const hamburger = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('open');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('open');
      });
    });
  }

  // Scroll Reveal Animations
  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-up').forEach(el => revealObserver.observe(el));

  // Dynamic Signature Menu Render & Filter Logic
  const menuGrid = document.getElementById('menuGrid');
  const menuSearch = document.getElementById('menuSearchInput');
  const filterBtns = document.querySelectorAll('.menu-filter-btn');

  let currentCategory = 'all';
  let searchQuery = '';

  function renderMenu() {
    if (!menuGrid) return;

    const filtered = menuItems.filter(item => {
      const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.desc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      menuGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-muted);">
          <p style="font-size: 1.2rem;">No matching dishes found for "${searchQuery}".</p>
          <button id="resetMenuBtn" class="btn btn-outline" style="margin-top: 1rem;">View Full Menu</button>
        </div>
      `;
      const resetBtn = document.getElementById('resetMenuBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          searchQuery = '';
          if (menuSearch) menuSearch.value = '';
          currentCategory = 'all';
          filterBtns.forEach(b => b.classList.remove('active'));
          filterBtns[0].classList.add('active');
          renderMenu();
        });
      }
      return;
    }

    menuGrid.innerHTML = filtered.map(dish => `
      <div class="menu-card fade-up active">
        <div class="menu-card-img-wrap">
          <img src="${dish.image}" alt="${dish.name}" loading="lazy" />
          <span class="diet-tag ${dish.diet}">${dish.diet === 'veg' ? '🌱 VEG' : '🍗 NON-VEG'}</span>
        </div>
        <div class="menu-card-content">
          <div class="menu-card-header">
            <h3 class="dish-name">${dish.name}</h3>
            <span class="dish-price">₹${dish.price}</span>
          </div>
          <p class="dish-desc">${dish.desc}</p>
          <div class="menu-card-footer">
            <span class="spice-rating" title="Spice level">${dish.spiceLevel}</span>
            <button onclick="addToCart(${dish.id}, '${dish.name.replace(/'/g, "\\'")}', ${dish.price})" class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.85rem;">
              + Add to Order
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        renderMenu();
      });
    });
  }

  if (menuSearch) {
    menuSearch.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderMenu();
    });
  }

  // Initial Menu Render
  renderMenu();

  // Initialize Modules
  initReservation();
  initOrderDrawer();
  initGalleryLightbox();
  initReviewsSlider();
});
