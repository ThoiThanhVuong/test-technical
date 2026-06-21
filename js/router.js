import Home from './pages/Home.js';
import List from './pages/List.js';
import Detail from './pages/Detail.js';
import Cart from './pages/Cart.js';

class Router {
  constructor() {
    this.routes = {
      '/': Home,
      '/books': List,
      '/book': Detail,
      '/bag': Cart
    };
    
    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('load', () => this.handleRoute());
  }

  parseLocation() {
    const hash = window.location.hash || '#/';
    const pathWithQuery = hash.slice(1); // Bỏ dấu #
    const [path, queryString] = pathWithQuery.split('?');
    
    const query = {};
    if (queryString) {
      queryString.split('&').forEach(param => {
        const [key, value] = param.split('=');
        query[key] = decodeURIComponent(value);
      });
    }

    return { path, query };
  }

 
  async handleRoute() {
    const { path, query } = this.parseLocation();
    
    const pageRenderFunction = this.routes[path] || this.routes['/'];
    
    const appContainer = document.getElementById('app');
    if (!appContainer) return;


    const mainElement = appContainer.querySelector('main');
    
    if (mainElement) {
      mainElement.style.opacity = '0';
      mainElement.style.transform = 'translateY(8px)';
      await new Promise(resolve => setTimeout(resolve, 150));
    }


    const pageHtml = await pageRenderFunction(query);
    const headerHtml = appContainer.querySelector('.header-wrapper')?.outerHTML || '';
    const footerHtml = appContainer.querySelector('.footer-wrapper')?.outerHTML || '';
    const modalHtml = appContainer.querySelector('.modal-overlay')?.outerHTML || '';
    const toastContainer = appContainer.querySelector('.toast-container');
    if (toastContainer) {
      toastContainer.innerHTML = '';
    }
    const toastHtml = toastContainer?.outerHTML || '<div class="toast-container" id="toast-container"></div>';
    appContainer.innerHTML = `
      ${headerHtml}
      <main>${pageHtml}</main>
      ${footerHtml}
      ${modalHtml}
      ${toastHtml}
    `;

    // Event listeners
    if (window.appInstance) {
      window.appInstance.rebindEvents();
    }

    // scroll top
    window.scrollTo(0, 0);
  }

  navigate(pathWithHash) {
    window.location.hash = pathWithHash;
  }
}

export const router = new Router();
export default router;
