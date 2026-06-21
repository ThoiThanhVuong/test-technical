export const Header = {
  render() {
    return `
      <header class="header-wrapper">
        <div class="container header-container">
          <!-- Logo bên trái -->
          <div class="logo" onclick="window.location.hash = '#/'">
            <div class="logo-circle">P</div>
            <span>Pages & Co.</span>
          </div>

          <!-- Nút bấm menu trên điện thoại -->
          <button class="menu-toggle" aria-label="Toggle navigation">
            <span></span>
            <span></span>
            <span></span>
          </button>

          <!-- Menu điều hướng chính -->
          <ul class="nav-links">
            <li><a href="#/" id="nav-home">Home</a></li>
            <li><a href="#/books" id="nav-shop">Shop All</a></li>
            <li><a href="#/books?genre=Fiction" id="nav-fiction">Fiction</a></li>
            <li><a href="#/books?genre=Mystery" id="nav-mystery">Mystery</a></li>
            <li><a href="#/books?genre=Children" id="nav-children">Children</a></li>
            <li><a href="#/books?genre=Poetry" id="nav-poetry">Poetry</a></li>
          </ul>

          <!-- Ô tìm kiếm -->
          <div class="search-container">
            <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input type="search" class="search-input" placeholder="Search titles, authors..." aria-label="Search books">
          </div>

          <!-- Các nút hành động bên phải -->
          <div class="header-actions">
            <!-- Sẽ được thay đổi động bởi App.updateUserMenu() dựa vào trạng thái đăng nhập -->
            <button class="btn-signin">Sign in</button>
            <a href="#/bag" class="btn-bag">
              Bag <span class="count">0</span>
            </a>
          </div>
        </div>
      </header>
    `;
  }
};

export default Header;
