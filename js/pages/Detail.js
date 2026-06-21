import { BOOKS } from '../data.js';
import { store } from '../store.js';
import BookCard from '../components/BookCard.js';

// Quản lý sự kiện thêm giỏ hàng và yêu thích
export function initDetailEvents() {
  const addBtn = document.querySelector('.btn-add-bag');
  const wishlistBtn = document.querySelector('.btn-wishlist-toggle');
  
  if (!addBtn) return;
  
  const bookId = parseInt(addBtn.dataset.id);
  const book = BOOKS.find(b => b.id === bookId);
  if (!book) return;

  // Xử lý Thêm giỏ hàng
  addBtn.onclick = () => {
    store.addToCart(bookId, 1);
    window.appInstance.showToast(`Đã thêm "${book.title}" vào giỏ hàng thành công!`);
  };

  // Xử lý Yêu thích
  if (wishlistBtn) {
    wishlistBtn.onclick = () => {
      const isWishlisted = store.toggleWishlist(bookId);
      wishlistBtn.classList.toggle('active', isWishlisted);
      
      const icon = wishlistBtn.querySelector('.wishlist-icon');
      icon.innerHTML = isWishlisted ? '&#9829;' : '&#9825;'; // Trái tim đầy (♥) hoặc rỗng (♡)
      
      window.appInstance.showToast(
        isWishlisted 
          ? `Đã thêm "${book.title}" vào danh sách yêu thích.` 
          : `Đã xoá khỏi danh sách yêu thích.`
      );
    };
  }
}

export function Detail(query = {}) {
  const bookId = parseInt(query.id);
  const book = BOOKS.find(b => b.id === bookId);

  // Nếu không tìm thấy cuốn sách nào khớp ID
  if (!book) {
    return `
      <div class="container text-center" style="padding: var(--spacing-xxl) 0;">
        <h1 class="serif-title" style="font-size: 2.5rem; margin-bottom: var(--spacing-md);">Book not found</h1>
        <p style="color: var(--text-secondary); margin-bottom: var(--spacing-lg);">The book you are looking for does not exist or has been removed.</p>
        <a href="#/books" class="btn-primary">Back to shop</a>
      </div>
    `;
  }

  // Ánh xạ thể loại sách sang các class CSS màu bìa sách
  const categoryClassMap = {
    'Fiction': 'cover-fiction',
    'Mystery': 'cover-mystery',
    'Sci-Fi': 'cover-scifi',
    'Poetry': 'cover-poetry',
    'Children': 'cover-children',
    'Non-fiction': 'cover-nonfiction',
    'Biography': 'cover-biography'
  };
  const coverClass = categoryClassMap[book.category] || 'cover-fiction';
  const isWishlisted = store.getWishlist().includes(book.id);

  // Lọc danh sách gợi ý liên quan (cùng thể loại, loại trừ cuốn hiện tại, lấy tối đa 2 cuốn)
  const recommendations = BOOKS
    .filter(b => b.category === book.category && b.id !== book.id)
    .slice(0, 2);

  // Nếu không đủ sách cùng thể loại, lấy các sách khác thay thế
  if (recommendations.length < 2) {
    const extra = BOOKS.filter(b => b.id !== book.id && !recommendations.includes(b)).slice(0, 2 - recommendations.length);
    recommendations.push(...extra);
  }

  return `
    <div class="container">
      <!-- Breadcrumbs đường dẫn -->
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="#/">Home</a>
        <span class="separator">/</span>
        <a href="#/books">Books</a>
        <span class="separator">/</span>
        <span class="current">${book.title}</span>
      </nav>

      <!-- Nội dung chi tiết sách -->
      <div class="detail-container">
        <!-- Cột trái: Bìa sách và hiệu ứng 3D -->
        <div class="detail-cover-container">
          <div class="detail-cover-wrapper">
            <div class="book-cover ${coverClass}">
              <h3 class="book-cover-title" style="font-size: 1.5rem;">${book.title}</h3>
              <span class="book-cover-author" style="font-size: 0.9rem;">${book.author}</span>
            </div>
          </div>
          <!-- Đổ bóng bìa sách ở dưới -->
          <div class="detail-cover-shadow"></div>
        </div>

        <!-- Cột phải: Thông tin chi tiết -->
        <div class="detail-info">
          <span class="detail-category label-caps">${book.category}</span>
          <h1 class="detail-title serif-title">${book.title}</h1>
          <span class="detail-author">by ${book.author}</span>

          <!-- Hàng Metadata thông số -->
          <div class="detail-meta-row">
            <span class="detail-rating">★ ${book.rating.toFixed(1)}</span>
            <span class="detail-meta-dot">&bull;</span>
            <span>${book.pages} pages</span>
            <span class="detail-meta-dot">&bull;</span>
            <span>${book.published}</span>
          </div>

          <!-- Khối hiển thị Giá tiền -->
          <div class="detail-price-row">
            <span class="detail-price">$${book.price.toFixed(2)}</span>
            ${book.originalPrice ? `<span class="detail-old-price">$${book.originalPrice.toFixed(2)}</span>` : ''}
          </div>

          <!-- Phần mô tả tóm tắt sách -->
          <p class="detail-desc">${book.description}</p>

          <!-- Hàng nút Hành động -->
          <div class="detail-actions">
            <!-- Nút Thêm vào giỏ -->
            <button class="btn-primary btn-add-bag" data-id="${book.id}">
              Add to bag &mdash; $${book.price.toFixed(2)}
            </button>
            
            <!-- Nút Yêu thích (Wishlist) -->
            <button class="btn-secondary btn-wishlist-toggle ${isWishlisted ? 'active' : ''}">
              <span class="wishlist-icon">${isWishlisted ? '&#9829;' : '&#9825;'}</span> Wishlist
            </button>
          </div>

          <!-- Lưới thông số kỹ thuật (Grid) -->
          <div class="detail-specs">
            <div class="spec-item">
              <span class="spec-label">Format</span>
              <span class="spec-value">Paperback</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Pages</span>
              <span class="spec-value">${book.pages}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Published</span>
              <span class="spec-value">${book.published}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Publisher</span>
              <span class="spec-value">${book.publisher}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Language</span>
              <span class="spec-value">${book.language}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">ISBN</span>
              <span class="spec-value">${book.isbn}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Mục sách liên quan ở dưới -->
      <section class="section-related" style="margin-top: var(--spacing-xxl);">
        <h2 class="serif-title" style="font-size: 1.75rem; margin-bottom: var(--spacing-lg); border-top: 1px solid var(--border-color); padding-top: var(--spacing-xl);">You may also like</h2>
        <div class="book-grid-5" style="grid-template-columns: repeat(2, 220px);">
          ${recommendations.map(book => BookCard.render(book)).join('')}
        </div>
      </section>
    </div>
  `;
}

export default Detail;
