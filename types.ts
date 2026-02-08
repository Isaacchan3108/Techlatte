
export type UserRole = 'admin' | 'editor' | 'viewer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface AuthSession {
  user: User | null;
  token: string | null;
}

export interface CaseStudy {
  id: string;
  partnerName: string;
  productName: string;
  productNameEn?: string;
  category: string;
  categoryEn?: string;
  description: string;
  descriptionEn?: string;
  imageUrl: string;
  result: string;
  resultEn?: string;
  region: string; 
  tags: string[];
  status?: 'active' | 'hidden';
  createdAt?: number;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
}

export interface Partner {
  id: string;
  name: string;
  type: string;
  logoText: string;
}

export interface Stat {
  label: string;
  labelEn?: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  moq: number;
  imageUrl: string;
  description: string;
  regions: string[];
  status: 'active' | 'hidden';
  specs: Record<string, string>;
}

export interface RFQ {
  id: string;
  distributorName: string;
  productName: string;
  status: 'pending' | 'negotiating' | 'closed';
}

export interface Distributor {
  id: string;
  name: string;
  region: string;
  logoUrl: string;
  verified: boolean;
  annualRevenue: string;
  focusIndustries: string[];
}
