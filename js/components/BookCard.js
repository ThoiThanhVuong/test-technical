export const BookCard = {
  render(book) {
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
    
    // tag
    let badgeHtml = '';
    if (book.badge === 'bestseller') {
      badgeHtml = `<span class="badge-tag badge-bestseller">Bestseller</span>`;
    } else if (book.badge === 'new') {
      badgeHtml = `<span class="badge-tag badge-new">New</span>`;
    }
    
    // giá
    const priceHtml = book.originalPrice 
      ? `<span class="book-price">$${book.price.toFixed(2)}</span>
         <span class="book-old-price">$${book.originalPrice.toFixed(2)}</span>`
      : `<span class="book-price">$${book.price.toFixed(2)}</span>`;
      
    return `
      <article class="book-card" onclick="window.location.hash = '#/book?id=${book.id}'" aria-label="${book.title} by ${book.author}">
        <div class="book-cover-wrapper">
          ${badgeHtml}
          <!-- Bìa sách 3D động dựng bằng CSS -->
          <div class="book-cover ${coverClass}">
            <h3 class="book-cover-title">${book.title}</h3>
            <span class="book-cover-author">${book.author}</span>
          </div>
        </div>
        
        <!-- Thông tin chi tiết hiển thị bên dưới bìa sách -->
        <div class="book-details">
          <h4 class="book-title" title="${book.title}">${book.title}</h4>
          <span class="book-author">${book.author}</span>
          <div class="book-meta-row">
            <div class="book-price-container">
              ${priceHtml}
            </div>
            <span class="book-rating">★ ${book.rating.toFixed(1)}</span>
          </div>
        </div>
      </article>
    `;
  }
};

export default BookCard;
