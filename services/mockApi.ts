import { UserProfile, AccessStatus, Lead, ContentItem, ContentType, LandingPageTemplate } from '../types';

// Mock Data
const MOCK_USER: UserProfile = {
  id: 'user-123',
  email: 'admin@bitradex.com',
  full_name: 'Alex Crypto',
  phone_number: '+1 555 0199',
  access_status: AccessStatus.Active,
  referral_id: 'admin01'
};

const MOCK_LEADS: Lead[] = [
  { id: 'l1', created_at: '2023-10-25T10:00:00Z', name: 'John Doe', email: 'john@example.com', phone: '555-1111', status: 'New', referrer_profile_id: 'user-123' },
  { id: 'l2', created_at: '2023-10-26T14:30:00Z', name: 'Sarah Smith', email: 'sarah@test.com', phone: '555-2222', status: 'Contacted', referrer_profile_id: 'user-123' },
  { id: 'l3', created_at: '2023-10-27T09:15:00Z', name: 'Mike Ross', email: 'mike@law.com', phone: '555-3333', status: 'Converted', referrer_profile_id: 'user-123' },
];

const MOCK_CONTENT: ContentItem[] = [
  { id: 'c1', title: 'Bitradex Masterclass PDF', description: 'Complete guide to affiliate marketing.', type: ContentType.PDF, url: '#' },
  { id: 'c2', title: 'Social Media Banner Pack', description: 'High conversion creatives for Instagram.', type: ContentType.Creative, url: '#', thumbnail: 'https://picsum.photos/400/300' },
  { id: 'c3', title: 'Q4 Market Analysis', description: 'Deep dive into crypto trends.', type: ContentType.PDF, url: '#' },
];

const MOCK_TEMPLATES: LandingPageTemplate[] = [
  { id: 't1', name: 'High Convert VSL', thumbnail: 'https://picsum.photos/200/150?random=1', template_html: '<html><body><h1>Exclusive Offer</h1>...</body></html>' },
  { id: 't2', name: 'Webinar Registration', thumbnail: 'https://picsum.photos/200/150?random=2', template_html: '<html><body><h1>Register Now</h1>...</body></html>' },
];

// Service Methods (Simulating Supabase)
export const api = {
  auth: {
    signIn: async (email: string): Promise<{ user: UserProfile | null, error: string | null }> => {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 800));
      if (email.includes('error')) return { user: null, error: 'Invalid credentials' };
      return { user: MOCK_USER, error: null };
    },
    signUp: async (email: string, name: string): Promise<{ user: UserProfile | null, error: string | null }> => {
      await new Promise(resolve => setTimeout(resolve, 800));
      return { user: { ...MOCK_USER, email, full_name: name }, error: null };
    },
    signOut: async () => {
      await new Promise(resolve => setTimeout(resolve, 300));
    },
    updateProfile: async (id: string, updates: Partial<UserProfile>) => {
       await new Promise(resolve => setTimeout(resolve, 500));
       // In a real app, this updates Supabase
       console.log('Updated profile', id, updates);
       return true;
    }
  },
  leads: {
    create: async (lead: Partial<Lead>, referralCode: string) => {
      await new Promise(resolve => setTimeout(resolve, 600));
      // Logic: Find referrer by code, then insert.
      if (referralCode === 'invalid') throw new Error("Invalid Referral ID");
      return { ...lead, id: 'new-lead-' + Date.now() };
    },
    getByUser: async (userId: string) => {
      await new Promise(resolve => setTimeout(resolve, 400));
      return MOCK_LEADS.filter(l => l.referrer_profile_id === userId);
    }
  },
  content: {
    getAll: async () => {
      await new Promise(resolve => setTimeout(resolve, 400));
      return MOCK_CONTENT;
    },
    getTemplates: async () => {
      await new Promise(resolve => setTimeout(resolve, 300));
      return MOCK_TEMPLATES;
    }
  }
};