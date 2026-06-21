import { BOOKS, CATEGORIES } from '../data.js';
import BookCard from '../components/BookCard.js';

export function List(query = {}) {
  const activeGenre = query.genre || '';
  const sortBy = query.sort || 'featured';
  const searchQuery = query.search || '';

  // LỌC sách (theo Thể loại và Từ khóa tìm kiếm)
  let filteredBooks = [...BOOKS];

  // Lọc theo thể loại
  if (activeGenre) {
    filteredBooks = filteredBooks.filter(book => book.category.toLowerCase() === activeGenre.toLowerCase());
  }

  // Lọc theo từ khóa tìm kiếm 
  if (searchQuery) {
    const term = searchQuery.toLowerCase();
    filteredBooks = filteredBooks.filter(book => 
      book.title.toLowerCase().includes(term) || 
      book.author.toLowerCase().includes(term)
    );
  }

  // SẮP XẾP sách
  if (sortBy === 'price-low') {
    filteredBooks.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredBooks.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredBooks.sort((a, b) => b.rating - a.rating);
  }

  //  hiển thị số lượng sách tìm thấy
  const countText = searchQuery 
    ? `Found ${filteredBooks.length} results for "${searchQuery}"`
    : `${filteredBooks.length} titles in the collection`;


  const filterPillsHtml = `
    <a href="#/books${searchQuery ? `?search=${encodeURIComponent(searchQuery)}` : ''}" 
       class="filter-pill ${!activeGenre ? 'active' : ''}">All</a>
    ${CATEGORIES.map(cat => {
      const isActive = activeGenre.toLowerCase() === cat.toLowerCase();
      let href = `#/books?genre=${cat}`;
      if (searchQuery) href += `&search=${encodeURIComponent(searchQuery)}`;
      if (sortBy !== 'featured') href += `&sort=${sortBy}`;
      
      return `<a href="${href}" class="filter-pill ${isActive ? 'active' : ''}">${cat}</a>`;
    }).join('')}
  `;


  const getSortHref = (sortVal) => {
    let hash = `#/books?sort=${sortVal}`;
    if (activeGenre) hash += `&genre=${activeGenre}`;
    if (searchQuery) hash += `&search=${encodeURIComponent(searchQuery)}`;
    return hash;
  };

  return `
    <div class="container">
      <!-- Breadcrumbs đường dẫn -->
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="#/">Home</a>
        <span class="separator">/</span>
        <span class="current">Books</span>
      </nav>

      <!-- Tiêu đề trang -->
      <div class="catalog-header">
        <h1 class="catalog-title serif-title">All books</h1>
        <p class="catalog-subtitle">${countText}</p>
      </div>

      <!-- Thanh bộ lọc và bộ chọn Sắp xếp -->
      <div class="catalog-controls">
        <!-- Pills chọn thể loại bên trái -->
        <div class="filters-wrapper">
          ${filterPillsHtml}
        </div>

        <!-- Dropdown sắp xếp bên phải -->
        <div class="sort-wrapper">
          <label class="sort-label" for="sort-select">Sort by</label>
          <select id="sort-select" class="sort-select" onchange="window.location.hash = this.value">
            <option value="${getSortHref('featured')}" ${sortBy === 'featured' ? 'selected' : ''}>Featured</option>
            <option value="${getSortHref('price-low')}" ${sortBy === 'price-low' ? 'selected' : ''}>Price: Low to High</option>
            <option value="${getSortHref('price-high')}" ${sortBy === 'price-high' ? 'selected' : ''}>Price: High to Low</option>
            <option value="${getSortHref('rating')}" ${sortBy === 'rating' ? 'selected' : ''}>Rating</option>
          </select>
        </div>
      </div>

      <!-- Danh sách sách dạng lưới Grid -->
      ${filteredBooks.length > 0 
        ? `<div class="book-grid-5">
             ${filteredBooks.map(book => BookCard.render(book)).join('')}
           </div>`
        : `<div class="cart-empty-state" style="margin-top: 2rem;">
             <h2 class="cart-empty-title">No books found</h2>
             <p class="cart-empty-desc">We couldn't find any books matching your filters. Try adjusting your search term or selecting another category.</p>
             <a href="#/books" class="btn-primary" style="margin-top: var(--spacing-sm);">Clear Filters</a>
           </div>`
      }
    </div>
  `;
}

export default List;
