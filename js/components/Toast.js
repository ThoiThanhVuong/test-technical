export const Toast = {
  show(message) {
    let container = document.getElementById('toast-container');
    
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    // Tạo phần tử toast mới
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="toast-success-icon">✓</span>
      <span class="toast-message">${message}</span>
    `;
    container.appendChild(toast);

    // Kích hoạt animation trượt hiện ra 
    setTimeout(() => toast.classList.add('show'), 10);

    // Tự động ẩn và xoá khỏi DOM sau 3 giây
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
};

export default Toast;
