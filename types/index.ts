// ─── Database Types ─────────────────────────────────────────────

export type UserRole = "member" | "editor" | "super_admin";
export type JobStatus = "pending" | "active" | "rejected";
export type JobMode = "Remote" | "Ofis" | "Hibrid";
export type JobType = "Tam ştat" | "Yarım ştat" | "Freelance" | "Equity";
export type AdminLevel = "super" | "editor";

export interface User {
  id: string;
  email: string;
  name: string;
  bio?: string;
  linkedin?: string;
  avatar_url?: string;
  role: UserRole;
  created_at: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  salary: string;
  category: string;
  mode: JobMode;
  type: JobType;
  description: string;
  tags: string[];
  contact_email: string;
  status: JobStatus;
  submitted_by?: string;
  created_at: string;
  // joined
  user?: Pick<User, "name" | "email">;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  type: string;
  capacity: number;
  color: string;
  gradient: string;
  created_at: string;
  // computed
  registration_count?: number;
}

export interface EventRegistration {
  id: string;
  event_id: string;
  user_id?: string;
  name: string;
  email: string;
  created_at: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  name?: string;
  active: boolean;
  created_at: string;
}

export interface AdminRole {
  id: string;
  user_id: string;
  level: AdminLevel;
  created_at: string;
}

// ─── Supabase DB Schema ──────────────────────────────────────────

export interface Database {
  public: {
    Tables: {
      users: { Row: User; Insert: Omit<User, "id" | "created_at">; Update: Partial<User> };
      jobs: { Row: Job; Insert: Omit<Job, "id" | "created_at">; Update: Partial<Job> };
      events: { Row: Event; Insert: Omit<Event, "id" | "created_at">; Update: Partial<Event> };
      event_registrations: { Row: EventRegistration; Insert: Omit<EventRegistration, "id" | "created_at">; Update: Partial<EventRegistration> };
      newsletter_subscribers: { Row: NewsletterSubscriber; Insert: Omit<NewsletterSubscriber, "id" | "created_at">; Update: Partial<NewsletterSubscriber> };
      admin_roles: { Row: AdminRole; Insert: Omit<AdminRole, "id" | "created_at">; Update: Partial<AdminRole> };
    };
  };
}
