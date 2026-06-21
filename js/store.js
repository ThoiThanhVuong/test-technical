import { BOOKS } from './data.js';

class Store {
  constructor() {
    // Tải trạng thái đăng nhập trước
    this.state = {
      user: JSON.parse(localStorage.getItem('pages_co_user')) || null,
      cart: [],
      wishlist: JSON.parse(localStorage.getItem('pages_co_wishlist')) || [],
      searchQuery: ''
    };
    
    // Tải giỏ hàng tương ứng với user
    this.state.cart = this.loadCartForCurrentUser();
    
    this.listeners = {};
  }

  // Chọn khóa lưu giỏ hàng trong localStorage dựa trên user hiện tại
  getCartStorageKey() {
    if (this.state.user) {
      return `pages_co_cart_${this.state.user.email}`;
    }
    return 'pages_co_cart_guest';
  }

  // Tải giỏ hàng từ localStorage
  loadCartForCurrentUser() {
    const key = this.getCartStorageKey();
    return JSON.parse(localStorage.getItem(key)) || [];
  }

  subscribe(event, callback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
    return () => {
      this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
    };
  }

  publish(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(data));
    }
  }
  
  // CART ACTIONS
  getCart() {
    return this.state.cart;
  }

  addToCart(bookId, quantity = 1) {
    const existingItem = this.state.cart.find(item => item.id === bookId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.state.cart.push({ id: bookId, quantity });
    }
    this.saveCart();
  }

  updateQuantity(bookId, quantity) {
    const item = this.state.cart.find(item => item.id === bookId);
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.saveCart();
    }
  }

  removeFromCart(bookId) {
    this.state.cart = this.state.cart.filter(item => item.id !== bookId);
    this.saveCart();
  }

  clearCart() {
    this.state.cart = [];
    this.saveCart();
  }

  saveCart() {
    const key = this.getCartStorageKey();
    localStorage.setItem(key, JSON.stringify(this.state.cart));
    this.publish('cart-change', this.state.cart);
  }

  getCartCount() {
    return this.state.cart.reduce((total, item) => total + item.quantity, 0);
  }

  getCartSubtotal() {
    return this.state.cart.reduce((total, item) => {
      const book = BOOKS.find(b => b.id === item.id);
      return total + (book ? book.price * item.quantity : 0);
    }, 0);
  }

  getCartTotal() {
    const subtotal = this.getCartSubtotal();
    if (subtotal === 0) return 0;
    const shipping = subtotal >= 35 ? 0 : 4.99;
    return subtotal + shipping;
  }

  // USER / AUTH ACTIONS
  getUser() {
    return this.state.user;
  }

  login(email, name = '') {
    const guestCart = [...this.state.cart];
    
    const user = {
      email,
      name: name || email.split('@')[0],
      createdAt: new Date().toISOString()
    };
    
    this.state.user = user;
    localStorage.setItem('pages_co_user', JSON.stringify(user));
  
    const userCartKey = this.getCartStorageKey();
    const userSavedCart = JSON.parse(localStorage.getItem(userCartKey)) || [];
    

    guestCart.forEach(guestItem => {
      const existing = userSavedCart.find(uItem => uItem.id === guestItem.id);
      if (existing) {
        existing.quantity += guestItem.quantity;
      } else {
        userSavedCart.push(guestItem);
      }
    });
    
    this.state.cart = userSavedCart;
    localStorage.setItem(userCartKey, JSON.stringify(userSavedCart));
    localStorage.removeItem('pages_co_cart_guest');
    
    this.publish('user-change', user);
    this.publish('cart-change', this.state.cart);
    
    return user;
  }

  logout() {
    this.state.user = null;
    localStorage.removeItem('pages_co_user');
    this.state.cart = this.loadCartForCurrentUser();
    
    this.publish('user-change', null);
    this.publish('cart-change', this.state.cart);
  }

  // wishlist actions
  getWishlist() {
    return this.state.wishlist;
  }

  toggleWishlist(bookId) {
    const index = this.state.wishlist.indexOf(bookId);
    if (index > -1) {
      this.state.wishlist.splice(index, 1);
    } else {
      this.state.wishlist.push(bookId);
    }
    localStorage.setItem('pages_co_wishlist', JSON.stringify(this.state.wishlist));
    this.publish('wishlist-change', this.state.wishlist);
    return this.isInWishlist(bookId);
  }

  isInWishlist(bookId) {
    return this.state.wishlist.includes(bookId);
  }

  // search actions
  getSearchQuery() {
    return this.state.searchQuery;
  }

  setSearchQuery(query) {
    this.state.searchQuery = query;
    this.publish('search-change', query);
  }
}

export const store = new Store();
export default store;
