export type TicketStatus = 'Open' | 'In Progress' | 'Resolved';
export type TicketPriority = 'Low' | 'Medium' | 'High';

export type TicketCategory =
  | 'Laptop / Hardware'
  | 'Wi-Fi / Network'
  | 'Software Access'
  | 'Email / Account'
  | 'Other';

export interface Ticket {
  id: number;
  full_name: string;
  email: string;
  department: string;
  phone: string;
  device_details: string;
  location: string;
  category: TicketCategory;
  priority: TicketPriority;
  description: string;
  attachment_path: string | null;
  attachment_name: string | null;
  status: TicketStatus;
  created_at: string;
  updated_at: string;
}