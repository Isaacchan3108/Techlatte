
import { CaseStudy, RFQ } from '../types';
import { SUCCESS_STORIES } from '../constants';

export const db = {
  products: {
    list: async (): Promise<CaseStudy[]> => {
      // Direct return of constants ensures that your code changes in constants.ts 
      // are always the "source of truth" for the live Vercel site.
      return SUCCESS_STORIES.map(s => ({ 
        ...s, 
        status: 'active' as const, 
        createdAt: Date.now() 
      }));
    },

    active: async (): Promise<CaseStudy[]> => {
      return await db.products.list();
    },

    upsert: async (product: CaseStudy): Promise<void> => {
      console.warn("Local storage upsert disabled for production-ready code-driven model.");
    },

    delete: async (id: string): Promise<void> => {
      console.warn("Local storage delete disabled for production-ready code-driven model.");
    }
  },

  rfqs: {
    list: async (): Promise<RFQ[]> => {
      return []; // Return empty for purely display platforms
    },

    create: async (rfq: Omit<RFQ, 'id'>): Promise<void> => {
      // In a real production scenario, you'd send this to an API or email service.
      console.log('Inquiry received for:', rfq.productName);
      await new Promise(r => setTimeout(r, 800));
    },

    // Fix: Added missing updateStatus method to satisfy AdminDashboard requirements
    updateStatus: async (id: string, status: RFQ['status']): Promise<void> => {
      console.log('Updating RFQ status:', id, status);
      // Simulate API latency for state updates
      await new Promise(r => setTimeout(r, 400));
    }
  }
};
