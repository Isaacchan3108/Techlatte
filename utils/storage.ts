
import { CaseStudy } from '../types';
import { SUCCESS_STORIES } from '../constants';

const STORAGE_KEY = 'tech_latte_products_v1';

export const storage = {
  // Get all products (initialize with default if empty)
  getProducts: (): CaseStudy[] => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
      // Seed initial data
      const initialData = SUCCESS_STORIES.map(item => ({
        ...item,
        status: 'active' as const,
        createdAt: Date.now()
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
      return initialData;
    } catch (e) {
      console.error("Failed to load products", e);
      return SUCCESS_STORIES;
    }
  },

  // Get only active products for the landing page
  getActiveProducts: (): CaseStudy[] => {
    const products = storage.getProducts();
    return products.filter(p => p.status !== 'hidden');
  },

  // Save a new or updated product
  saveProduct: (product: CaseStudy): void => {
    const products = storage.getProducts();
    const index = products.findIndex(p => p.id === product.id);
    
    if (index >= 0) {
      // Update
      products[index] = { ...product };
    } else {
      // Create - insert at the top
      products.unshift({ ...product, createdAt: Date.now() });
    }
    
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch (e) {
      alert("儲存失敗：圖片可能太大導致瀏覽器空間不足。");
    }
  },

  // NEW: Save the entire list (for reordering)
  reorderProducts: (newOrderProducts: CaseStudy[]): void => {
    try {
       localStorage.setItem(STORAGE_KEY, JSON.stringify(newOrderProducts));
    } catch (e) {
       console.error("Failed to save order", e);
    }
  },

  // Delete a product
  deleteProduct: (id: string): void => {
    const products = storage.getProducts();
    const newProducts = products.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProducts));
  },

  // Reset to default
  resetData: (): void => {
    localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  }
};
