export const Footer = {
  render() {
    return `
      <footer class="footer-wrapper">
        <div class="container footer-top">
          <!--  Thông tin Logo và MXH -->
          <div class="footer-logo-col">
            <div class="logo footer-logo">
              <div class="footer-logo-circle">P</div>
              <span>Pages & Co.</span>
            </div>
            <p class="footer-desc">
              An independent bookshop for readers who like to take their time. Open since 1998.
            </p>
            <div class="footer-socials">
              <a href="#" class="social-circle" aria-label="LinkedIn">In</a>
              <a href="#" class="social-circle" aria-label="Twitter X">X</a>
              <a href="#" class="social-circle" aria-label="Facebook">f</a>
            </div>
          </div>

          <!--  Danh mục mua sắm -->
          <div class="footer-links-col">
            <span class="footer-heading">Shop</span>
            <ul class="footer-links">
              <li><a href="#/books">New arrivals</a></li>
              <li><a href="#/books">Bestsellers</a></li>
              <li><a href="#/books?genre=Fiction">Fiction</a></li>
              <li><a href="#/books?genre=Children">Children</a></li>
              <li><a href="#/books">Gift cards</a></li>
            </ul>
          </div>

          <!--  Giới thiệu -->
          <div class="footer-links-col">
            <span class="footer-heading">About</span>
            <ul class="footer-links">
              <li><a href="#">Our story</a></li>
              <li><a href="#">Events</a></li>
              <li><a href="#">Visit the shop</a></li>
              <li><a href="#">Journal</a></li>
            </ul>
          </div>

          <!--  Hỗ trợ khách hàng -->
          <div class="footer-links-col">
            <span class="footer-heading">Help</span>
            <ul class="footer-links">
              <li><a href="#">Shipping</a></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          <!-- Đăng ký nhận bản tin -->
          <div class="footer-newsletter-col">
            <span class="footer-heading">The Reading Room</span>
            <p class="footer-desc" style="max-width: 100%;">
              One handpicked recommendation in your inbox each week.
            </p>
            <form class="newsletter-form" onsubmit="event.preventDefault(); window.appInstance.showToast('Cảm ơn bạn đã đăng ký nhận bản tin!'); this.reset();">
              <input type="email" class="newsletter-input" placeholder="Email address" required aria-label="Email address for newsletter">
              <button type="submit" class="btn-newsletter">Join</button>
            </form>
          </div>
        </div>

        <!-- Chân trang dưới cùng -->
        <div class="container footer-bottom">
          <span>© 2026 Pages & Co. · Privacy · Terms</span>
          <span>Free shipping on orders over $35</span>
        </div>
      </footer>
    `;
  }
};

export default Footer;
