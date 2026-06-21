import { store } from '../store.js';

export const LoginModal = {
  isSignUpMode: false,

  // render giao diện
  render() {
    return `
      <div class="modal-overlay" id="login-modal">
        <div class="modal-container" id="modal-content-wrapper">
          <!-- Nội dung chi tiết Form sẽ được vẽ động ở đây -->
          ${this.getFormHTML()}
        </div>
      </div>
    `;
  },

  // giao diện đăng nhập
  getSignInHTML() {
    return `
      <button class="modal-close" id="close-modal" aria-label="Close modal">&times;</button>
      
      <div class="modal-header">
        <div class="modal-logo">P</div>
        <h2 class="modal-title">Welcome back</h2>
        <p class="modal-subtitle">Sign in to access your bag, orders and wishlist.</p>
      </div>

      <form class="modal-form" id="login-form">
        <div class="form-group">
          <label class="form-label" for="login-email">Email</label>
          <input type="email" id="login-email" class="input-text" placeholder="you@example.com" required>
        </div>
        
        <div class="form-group">
          <label class="form-label" for="login-password">Password</label>
          <input type="password" id="login-password" class="input-text" placeholder="••••••••" required>
        </div>

        <button type="submit" class="btn-primary btn-submit">Sign in</button>
      </form>

      <p class="modal-footer-text">
        New here? <a href="#" id="link-go-signup">Create an account</a>
      </p>
    `;
  },
//  giao diện đăng ký
  getSignUpHTML() {
    return `
      <button class="modal-close" id="close-modal" aria-label="Close modal">&times;</button>
      
      <div class="modal-header">
        <div class="modal-logo">P</div>
        <h2 class="modal-title">Create account</h2>
        <p class="modal-subtitle">Join Pages & Co. to track orders and save your wishlist.</p>
      </div>

      <form class="modal-form" id="signup-form">
        <div class="form-group">
          <label class="form-label" for="signup-name">Full Name</label>
          <input type="text" id="signup-name" class="input-text" placeholder="Your name" required>
        </div>

        <div class="form-group">
          <label class="form-label" for="signup-email">Email</label>
          <input type="email" id="signup-email" class="input-text" placeholder="you@example.com" required>
        </div>
        
        <div class="form-group">
          <label class="form-label" for="signup-password">Password</label>
          <input type="password" id="signup-password" class="input-text" placeholder="••••••••" required>
        </div>

        <button type="submit" class="btn-primary btn-submit">Create account</button>
      </form>

      <p class="modal-footer-text">
        Already have an account? <a href="#" id="link-go-signin">Sign in</a>
      </p>
    `;
  },

  getFormHTML() {
    return this.isSignUpMode ? this.getSignUpHTML() : this.getSignInHTML();
  },

  refreshModalContent(modal) {
    const wrapper = modal.querySelector('#modal-content-wrapper');
    if (wrapper) {
      wrapper.innerHTML = this.getFormHTML();
    
      this.bindModalEvents(modal);
    }
  },

  open() {
    const modal = document.getElementById('login-modal');
    if (modal) {
      this.isSignUpMode = false;
      this.refreshModalContent(modal);
      
      modal.classList.add('active');
      setTimeout(() => {
        modal.querySelector('.input-text')?.focus();
      }, 100);
    }
  },

  close() {
    const modal = document.getElementById('login-modal');
    if (modal) {
      modal.classList.remove('active');
    }
  },

  bindModalEvents(modal) {
    const closeBtn = modal.querySelector('#close-modal');
    if (closeBtn) {
      closeBtn.onclick = () => this.close();
    }

    modal.onclick = (e) => {
      if (e.target === modal) {
        this.close();
      }
    };

    //  chuyển hướng sang form Đăng ký
    const goSignUp = modal.querySelector('#link-go-signup');
    if (goSignUp) {
      goSignUp.onclick = (e) => {
        e.preventDefault();
        this.isSignUpMode = true;
        this.refreshModalContent(modal);
      };
    }

    // chuyển hướng về form Đăng nhập
    const goSignIn = modal.querySelector('#link-go-signin');
    if (goSignIn) {
      goSignIn.onclick = (e) => {
        e.preventDefault();
        this.isSignUpMode = false;
        this.refreshModalContent(modal);
      };
    }

    // Xử lý submit Form Đăng nhập
    const loginForm = modal.querySelector('#login-form');
    if (loginForm) {
      loginForm.onsubmit = (e) => {
        e.preventDefault();
        const email = loginForm.querySelector('#login-email').value.trim();
        if (email) {
          store.login(email);
          this.close();
          window.appInstance.showToast(`Chào mừng ${email.split('@')[0]} quay lại!`);
        }
      };
    }

    //  Xử lý submit Form Đăng ký
    const signupForm = modal.querySelector('#signup-form');
    if (signupForm) {
      signupForm.onsubmit = (e) => {
        e.preventDefault();
        const name = signupForm.querySelector('#signup-name').value.trim();
        const email = signupForm.querySelector('#signup-email').value.trim();
        
        if (email) {
          // Lưu trạng thái đăng nhập 
          const user = {
            email,
            name: name,
            createdAt: new Date().toISOString()
          };
          // Cập nhật store
          store.state.user = user;
          localStorage.setItem('pages_co_user', JSON.stringify(user));
          store.publish('user-change', user);
          
          this.close();
          window.appInstance.showToast(`Đăng ký thành công! Chào mừng ${name}.`);
        }
      };
    }
  }
};

export default LoginModal;
