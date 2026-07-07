import { create } from 'zustand';
import { Company, Review } from '../types';
import { INITIAL_COMPANIES } from '../data/mockData';

interface CompanyState {
  companies: Company[];
  loading: boolean;
  
  addCompany: (company: Omit<Company, 'id' | 'rating' | 'reviews'>) => Company;
  updateCompany: (companyId: string, updates: Partial<Company>) => void;
  addReview: (companyId: string, review: Omit<Review, 'id' | 'createdAt'>) => void;
  deleteCompany: (companyId: string) => void;
}

const getStoredCompanies = (): Company[] => {
  const stored = localStorage.getItem('portal_companies');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return INITIAL_COMPANIES;
    }
  }
  localStorage.setItem('portal_companies', JSON.stringify(INITIAL_COMPANIES));
  return INITIAL_COMPANIES;
};

export const useCompanyStore = create<CompanyState>((set, get) => ({
  companies: getStoredCompanies(),
  loading: false,

  addCompany: (companyData) => {
    const companies = get().companies;
    const newCompany: Company = {
      ...companyData,
      id: `company-${Date.now()}`,
      rating: 5.0,
      reviews: []
    };
    const updatedCompanies = [...companies, newCompany];
    localStorage.setItem('portal_companies', JSON.stringify(updatedCompanies));
    set({ companies: updatedCompanies });
    return newCompany;
  },

  updateCompany: (companyId, updates) => {
    const companies = get().companies;
    const updatedCompanies = companies.map((c) => 
      c.id === companyId ? { ...c, ...updates } : c
    );
    localStorage.setItem('portal_companies', JSON.stringify(updatedCompanies));
    set({ companies: updatedCompanies });
  },

  addReview: (companyId, reviewData) => {
    const companies = get().companies;
    const updatedCompanies = companies.map((c) => {
      if (c.id === companyId) {
        const newReview: Review = {
          ...reviewData,
          id: `rev-${Date.now()}`,
          createdAt: new Date().toISOString().split('T')[0]
        };
        const updatedReviews = [newReview, ...c.reviews];
        const averageRating = parseFloat(
          (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1)
        );
        return {
          ...c,
          reviews: updatedReviews,
          rating: averageRating
        };
      }
      return c;
    });
    localStorage.setItem('portal_companies', JSON.stringify(updatedCompanies));
    set({ companies: updatedCompanies });
  },

  deleteCompany: (companyId) => {
    const companies = get().companies;
    const updatedCompanies = companies.filter((c) => c.id !== companyId);
    localStorage.setItem('portal_companies', JSON.stringify(updatedCompanies));
    set({ companies: updatedCompanies });
  }
}));
