export enum AccessStatus {
  Active = 'Active',
  Inactive = 'Inactive',
  Suspended = 'Suspended'
}

export enum ContentType {
  PDF = 'pdf',
  Creative = 'creative',
  Video = 'video'
}

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  phone_number?: string;
  access_status: AccessStatus;
  referral_id: string; // The ID this user gives to others
}

export interface Lead {
  id: string;
  created_at: string;
  name: string;
  email: string;
  phone: string;
  status: 'New' | 'Contacted' | 'Converted' | 'Lost';
  referrer_profile_id: string;
}

export interface ContentItem {
  id: string;
  title: string;
  description: string;
  type: ContentType;
  url: string; // In real app, this is a storage path
  thumbnail?: string;
}

export interface LandingPageTemplate {
  id: string;
  name: string;
  thumbnail: string;
  template_html: string;
}