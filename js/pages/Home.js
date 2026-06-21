import { BOOKS } from '../data.js';
import BookCard from '../components/BookCard.js';


export function initHomeCarousel() {
  const container = document.querySelector('.hero-carousel-container');
  if (!container) return;

  const inner = container.querySelector('.hero-carousel-inner');
  const slides = container.querySelectorAll('.hero-slide');
  const indicators = container.querySelectorAll('.indicator');
  const prevBtn = container.querySelector('.arrow-left');
  const nextBtn = container.querySelector('.arrow-right');
  
  let currentSlide = 0;
  const totalSlides = slides.length;
  let slideInterval;

  function showSlide(index) {
    currentSlide = (index + totalSlides) % totalSlides;
   
    inner.style.transform = `translateX(-${currentSlide * (100 / totalSlides)}%)`;
    indicators.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentSlide);
    });
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  // Tự động chuyển slide sau 5 giây
  function startAutoPlay() {
    stopAutoPlay();
    slideInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoPlay() {
    if (slideInterval) clearInterval(slideInterval);
  }

  prevBtn.onclick = () => {
    prevSlide();
    startAutoPlay(); 
  };

  nextBtn.onclick = () => {
    nextSlide();
    startAutoPlay();
  };

  indicators.forEach((dot, idx) => {
    dot.onclick = () => {
      showSlide(idx);
      startAutoPlay();
    };
  });

  container.onmouseenter = stopAutoPlay;
  container.onmouseleave = startAutoPlay;

  startAutoPlay();
}

export function Home() {

  // 5 cuốn đầu tiên
  const featuredBooks = BOOKS.slice(0, 5);
  // Bestsellers 
  const bestsellerBooks = BOOKS.filter(book => book.badge === 'bestseller').slice(0, 4);
  // New arrivals
  const newArrivalBooks = BOOKS.filter(book => book.badge === 'new').slice(0, 4);

  return `
    <div class="container">
      <!-- 1. HERO CAROUSEL BANNER -->
      <section class="hero-section">
        <div class="hero-carousel-container" aria-label="Featured books showcase">
          <div class="hero-carousel-inner">
            <!-- Slide 1 -->
            <div class="hero-slide slide-1">
              <div class="slide-content">
                <span class="slide-label">Staff Favourites</span>
                <h2 class="slide-title">The shelves we keep coming back to</h2>
                <p class="slide-desc">Our booksellers pick the titles they can't stop pressing into customers' hands.</p>
                <button class="btn-hero" onclick="window.location.hash = '#/books'">Browse bestsellers</button>
              </div>
            </div>
            <!-- Slide 2 -->
            <div class="hero-slide slide-2">
              <div class="slide-content">
                <span class="slide-label">Mystery Selection</span>
                <h2 class="slide-title">Discover Hidden Mysteries</h2>
                <p class="slide-desc">Delve into stories that keep you guessing and turning pages until the very last page.</p>
                <button class="btn-hero" onclick="window.location.hash = '#/books?genre=Mystery'">Explore Mystery</button>
              </div>
            </div>
            <!-- Slide 3 -->
            <div class="hero-slide slide-3">
              <div class="slide-content">
                <span class="slide-label">Children's Library</span>
                <h2 class="slide-title">A World of Imagination</h2>
                <p class="slide-desc">Beautiful stories, bedtime books, and illustrated tales for young readers and kids of all ages.</p>
                <button class="btn-hero" onclick="window.location.hash = '#/books?genre=Children'">Explore Children</button>
              </div>
            </div>
          </div>
          
          <!-- Nút điều khiển -->
          <button class="carousel-arrow arrow-left" aria-label="Previous slide">&#8249;</button>
          <button class="carousel-arrow arrow-right" aria-label="Next slide">&#8250;</button>
          
          <!-- Các chấm tròn indicators -->
          <div class="carousel-indicators">
            <span class="indicator active" data-slide="0"></span>
            <span class="indicator" data-slide="1"></span>
            <span class="indicator" data-slide="2"></span>
          </div>
        </div>
      </section>

      <!-- BROWSE BY GENRE -->
      <section class="section-genre">
        <div class="section-header">
          <div>
            <span class="label-caps section-label">Find your shelf</span>
            <h2 class="section-title">Browse by genre</h2>
          </div>
        </div>
        <div class="genre-grid">
          <div class="genre-card cover-fiction" onclick="window.location.hash = '#/books?genre=Fiction'">
            <span class="genre-name">Fiction</span>
            <span class="genre-count">3 titles</span>
          </div>
          <div class="genre-card cover-mystery" onclick="window.location.hash = '#/books?genre=Mystery'">
            <span class="genre-name">Mystery</span>
            <span class="genre-count">2 titles</span>
          </div>
          <div class="genre-card cover-scifi" onclick="window.location.hash = '#/books?genre=Sci-Fi'">
            <span class="genre-name">Sci-Fi</span>
            <span class="genre-count">2 titles</span>
          </div>
          <div class="genre-card cover-poetry" onclick="window.location.hash = '#/books?genre=Poetry'">
            <span class="genre-name">Poetry</span>
            <span class="genre-count">2 titles</span>
          </div>
          <div class="genre-card cover-children" onclick="window.location.hash = '#/books?genre=Children'">
            <span class="genre-name">Children</span>
            <span class="genre-count">2 titles</span>
          </div>
          <div class="genre-card cover-nonfiction" onclick="window.location.hash = '#/books?genre=Non-fiction'">
            <span class="genre-name">Non-fiction</span>
            <span class="genre-count">2 titles</span>
          </div>
        </div>
      </section>

      <!-- FEATURED THIS MONTH -->
      <section class="section-featured">
        <div class="section-header">
          <div>
            <span class="label-caps section-label">Editor's Picks</span>
            <h2 class="section-title">Featured this month</h2>
          </div>
          <a href="#/books" class="view-all-link">View all &rarr;</a>
        </div>
        <div class="book-grid-5">
          ${featuredBooks.map(book => BookCard.render(book)).join('')}
        </div>
      </section>

      <!-- 4. PROMOTION BANNER -->
      <section class="promo-banner">
        <div class="promo-text-container">
          <span class="label-caps promo-label">The Reading Room</span>
          <h2 class="promo-title">Free shipping on every order over $35</h2>
          <p class="promo-desc">Plus 15% off your first month and a weekly recommendation picked just for you.</p>
        </div>
        <button class="btn-promo" onclick="window.location.hash = '#/books'">Join free</button>
      </section>

      <!-- BESTSELLERS -->
      <section class="section-bestsellers">
        <div class="section-header">
          <div>
            <span class="label-caps section-label">Most loved</span>
            <h2 class="section-title">Bestsellers</h2>
          </div>
          <a href="#/books" class="view-all-link">View all &rarr;</a>
        </div>
        <div class="book-grid-4">
          ${bestsellerBooks.map(book => BookCard.render(book)).join('')}
        </div>
      </section>

      <!-- NEW ARRIVALS -->
      <section class="section-new-arrivals">
        <div class="section-header">
          <div>
            <span class="label-caps section-label">Hot off the press</span>
            <h2 class="section-title">New arrivals</h2>
          </div>
          <a href="#/books" class="view-all-link">View all &rarr;</a>
        </div>
        <div class="book-grid-4">
          ${newArrivalBooks.map(book => BookCard.render(book)).join('')}
        </div>
      </section>
    </div>
  `;
}

export default Home;
