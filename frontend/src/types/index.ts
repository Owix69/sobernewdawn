// Supabase Types and Interfaces

export interface SiteInfo {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  veteranFriendly: boolean;
  founded: string;
}

export interface Statement {
  title: string;
  content: string;
}

export interface PolicyItem {
  title: string;
  description: string;
}

export interface PolicyStatement extends Statement {
  keyPolicies: PolicyItem[];
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  experience: string;
  description: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

export interface ContactSubmission extends ContactFormData {
  id?: string;
  created_at?: string;
  status?: 'new' | 'contacted' | 'resolved';
}

// Database types for Supabase
export interface Database {
  public: {
    Tables: {
      contact_submissions: {
        Row: ContactSubmission;
        Insert: Omit<ContactSubmission, 'id' | 'created_at'>;
        Update: Partial<ContactSubmission>;
      };
    };
  };
}
