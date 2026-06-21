import Header from './components/Header.js';
import Footer from './components/Footer.js';
import LoginModal from './components/LoginModal.js';
import { router } from './router.js';
import { store } from './store.js';
import { initHomeCarousel } from './pages/Home.js';
import { initDetailEvents } from './pages/Detail.js';
import { initCartEvents } from './pages/Cart.js';

class App {
  constructor() {
    this.appContainer = null;
  }

  init() {
    this.appContainer = document.getElementById('app');
    if (!this.appContainer) return;

    window.appInstance = this;

    this.renderShell();
    this.rebindEvents();

    store.subscribe('cart-change', () => {
      this.updateCartBadge();
    });

    store.subscribe('user-change', () => {
      this.updateUserMenu();
    });
  }

  // Dựng khung  HTML chính
  renderShell() {
    this.appContainer.innerHTML = `
      ${Header.render()}
      <main></main>
      ${Footer.render()}
      ${LoginModal.render()}
      <div class="toast-container" id="toast-container"></div>
    `;
  }

  rebindEvents() {
    // mục Tìm kiếm 
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
      searchInput.value = store.getSearchQuery();
      
      searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
          const query = searchInput.value.trim();
          store.setSearchQuery(query);
          router.navigate(`/books?search=${encodeURIComponent(query)}`);
        }
      });
    }

    // menu
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
      menuToggle.onclick = () => {
        navLinks.classList.toggle('active');
      };
      
      navLinks.querySelectorAll('a').forEach(link => {
        link.onclick = () => {
          navLinks.classList.remove('active');
        };
      });
    }

    // signin
    const signInBtn = document.querySelector('.btn-signin');
    if (signInBtn) {
      signInBtn.onclick = () => {
        LoginModal.open();
      };
    }
    // signout
    const signOutBtn = document.querySelector('.btn-signout');
    if (signOutBtn) {
      signOutBtn.onclick = () => {
        store.logout();
        this.showToast('Bạn đã đăng xuất thành công.');
      };
    }


    
    //  banner trượt 
    if (document.querySelector('.hero-carousel-container')) {
      initHomeCarousel();
    }

    //  Thêm giỏ hàng
    if (document.querySelector('.detail-container')) {
      initDetailEvents();
    }

    // giỏ hàng
    if (document.querySelector('.cart-layout')) {
      initCartEvents();
    }

    this.updateActiveNavLinks();

    // Cập nhật giá trị số lượng túi hàng & menu đăng nhập ban đầu
    this.updateCartBadge();
    this.updateUserMenu();
  }

  updateActiveNavLinks() {
    const currentHash = window.location.hash || '#/';
    document.querySelectorAll('.nav-links a').forEach(link => {
      const href = link.getAttribute('href');
      if (currentHash === href) {
        link.classList.add('active');
      } else if (currentHash.startsWith('#/books') && href === '#/books' && !currentHash.includes('genre')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // Cập nhật số lượng hiển thị trên giỏ hàng
  updateCartBadge() {
    const badge = document.querySelector('.btn-bag span.count');
    if (badge) {
      badge.textContent = store.getCartCount();
    }
  }

  // Cập nhật Menu Đăng nhập/Tên người dùng tùy thuộc vào trạng thái
  updateUserMenu() {
    const headerActions = document.querySelector('.header-actions');
    if (!headerActions) return;

    const user = store.getUser();
    if (user) {
      headerActions.innerHTML = `
        <span class="user-greeting" style="font-size: 0.85rem; font-weight: 500; color: var(--text-secondary);">Xin chào, ${user.name}</span>
        <button class="btn-signin btn-signout">Đăng xuất</button>
        <a href="#/bag" class="btn-bag">Bag <span class="count">${store.getCartCount()}</span></a>
      `;
      const signOutBtn = headerActions.querySelector('.btn-signout');
      if (signOutBtn) {
        signOutBtn.onclick = () => {
          store.logout();
          this.showToast('Bạn đã đăng xuất.');
        };
      }
    } else {
      headerActions.innerHTML = `
        <button class="btn-signin">Sign in</button>
        <a href="#/bag" class="btn-bag">Bag <span class="count">${store.getCartCount()}</span></a>
      `;
      const signInBtn = headerActions.querySelector('.btn-signin');
      if (signInBtn) {
        signInBtn.onclick = () => {
          LoginModal.open();
        };
      }
    }
  }

  // Hiển thị thông báo Toast nhanh
  showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="toast-success-icon">✓</span>
      <span class="toast-message">${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300); 
    }, 3000);
  }
}

const app = new App();
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
