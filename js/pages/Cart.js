import { BOOKS } from '../data.js';
import { store } from '../store.js';
import { router } from '../router.js';
import LoginModal from '../components/LoginModal.js';

export function initCartEvents() {
  const container = document.querySelector('.cart-layout');
  if (!container) return;

  //  các nút Tăng (+) / Giảm (-) số lượng
  container.querySelectorAll('.quantity-btn').forEach(btn => {
    btn.onclick = () => {
      const bookId = parseInt(btn.dataset.id);
      const action = btn.dataset.action;
      const item = store.getCart().find(i => i.id === bookId);
      
      if (item) {
        const newQty = action === 'increase' ? item.quantity + 1 : item.quantity - 1;
        if (newQty <= 0) {
          store.removeFromCart(bookId);
        } else {
          store.updateQuantity(bookId, newQty);
        }
        router.handleRoute();
      }
    };
  });

  // nút Remove 
  container.querySelectorAll('.btn-cart-remove').forEach(btn => {
    btn.onclick = (e) => {
      e.preventDefault();
      const bookId = parseInt(btn.dataset.id);
      store.removeFromCart(bookId);
      window.appInstance.showToast('Đã xoá sách khỏi túi hàng.');
      router.handleRoute();
    };
  });

  // Checkout
  const checkoutBtn = container.querySelector('.btn-checkout');
  if (checkoutBtn) {
    checkoutBtn.onclick = () => {
      const user = store.getUser();
      
      // Nếu chưa đăng nhập
      if (!user) {
        window.appInstance.showToast('Vui lòng đăng nhập để thanh toán đơn hàng.');
        LoginModal.open();
      } else {
        window.appInstance.showToast('Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại Pages & Co.');
        store.clearCart();
        setTimeout(() => {
          router.navigate('/');
        }, 1500);
      }
    };
  }
}

//render giao diện 
export function Cart() {
  const cart = store.getCart();
  const subtotal = store.getCartSubtotal();
  const shippingThreshold = 35.00;
  
  // Trạng thái giỏ hàng rỗng
  if (cart.length === 0) {
    return `
      <div class="container" style="margin-top: var(--spacing-md);">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="#/">Home</a>
          <span class="separator">/</span>
          <span class="current">Bag</span>
        </nav>
        <div class="cart-title-row">
          <h1 class="cart-title serif-title">Your bag</h1>
        </div>
        <div class="cart-empty-state">
          <h2 class="cart-empty-title">Your bag is empty</h2>
          <p class="cart-empty-desc">Explore our collections and add your favorite books to the bag.</p>
          <a href="#/books" class="btn-primary" style="margin-top: var(--spacing-sm);">Browse Books</a>
        </div>
      </div>
    `;
  }

  // 1. Phí ship và thông số ProgressBar miễn phí vận chuyển
  const isFreeShipping = subtotal >= shippingThreshold;
  const shippingCost = isFreeShipping ? 0 : 4.99;
  const total = subtotal + shippingCost;
  
  // Tính % tiến độ miễn phí ship
  const shippingProgressPercent = Math.min(100, (subtotal / shippingThreshold) * 100);
  const remainingForFreeShipping = shippingThreshold - subtotal;
  
  // Dựng thông điệp khuyến khích mua thêm
  const shippingMessage = isFreeShipping
    ? `You qualify for <span class="accent">Free Shipping</span>!`
    : `Spend <span class="accent">$${remainingForFreeShipping.toFixed(2)}</span> more to get <span class="accent">Free Shipping</span>!`;

  // Danh sách sản phẩm trong giỏ hàng
  const itemsHtml = cart.map(item => {
    const book = BOOKS.find(b => b.id === item.id);
    if (!book) return '';
    
    // thể loại sách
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
    const itemTotal = book.price * item.quantity;

    return `
      <div class="cart-item">
        <!-- Thumbnail bìa sách -->
        <div class="cart-item-cover ${coverClass}"></div>
        
        <!-- Thông tin và nút Remove -->
        <div class="cart-item-info">
          <h3 class="cart-item-title">${book.title}</h3>
          <span class="cart-item-author">${book.author}</span>
          <a href="#" class="btn-cart-remove" data-id="${book.id}">Remove</a>
        </div>
        
        <!-- Nút tăng giảm số lượng (+/-) -->
        <div class="quantity-control">
          <button class="quantity-btn" data-id="${book.id}" data-action="decrease" aria-label="Decrease quantity">&minus;</button>
          <span class="quantity-value">${item.quantity}</span>
          <button class="quantity-btn" data-id="${book.id}" data-action="increase" aria-label="Increase quantity">&plus;</button>
        </div>
        
        <!-- Giá tổng cộng sản phẩm -->
        <div class="cart-item-price">$${itemTotal.toFixed(2)}</div>
      </div>
    `;
  }).join('');

  return `
    <div class="container" style="margin-top: var(--spacing-md);">
      <!-- Breadcrumbs đường dẫn -->
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="#/">Home</a>
        <span class="separator">/</span>
        <span class="current">Bag</span>
      </nav>

      <!-- Tiêu đề trang -->
      <div class="cart-title-row">
        <h1 class="cart-title serif-title">Your bag</h1>
      </div>

      <!-- Bố cục giỏ hàng hai cột -->
      <div class="cart-layout">
        <!-- Cột trái: Danh sách các mặt hàng -->
        <div class="cart-items-container">
          ${itemsHtml}
        </div>

        <!-- Cột phải: Bảng thanh toán hóa đơn -->
        <div class="summary-container">
          <h2 class="summary-title serif-title">Order summary</h2>
          
          <!-- Shipping progress bar sáng tạo -->
          <div class="shipping-progress-wrapper">
            <p class="shipping-message">${shippingMessage}</p>
            <div class="shipping-bar-bg">
              <div class="shipping-bar-fill" style="width: ${shippingProgressPercent}%"></div>
            </div>
          </div>

          <!-- Chi tiết phí -->
          <div class="summary-row">
            <span>Subtotal (${cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
            <span>$${subtotal.toFixed(2)}</span>
          </div>
          <div class="summary-row">
            <span>Shipping</span>
            <span>${isFreeShipping ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
          </div>
          
          <div class="summary-divider"></div>
          
          <!-- Tổng cộng -->
          <div class="summary-row total">
            <span>Total</span>
            <span class="summary-total-price">$${total.toFixed(2)}</span>
          </div>

          <!-- Nút bấm đặt hàng -->
          <button class="btn-primary btn-checkout">Checkout</button>
          <p class="checkout-note">You'll be asked to sign in to complete your order.</p>
        </div>
      </div>
    </div>
  `;
}

export default Cart;
