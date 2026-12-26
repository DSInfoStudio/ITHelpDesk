import axios from 'axios';
import type { Ticket, TicketSummary, TicketStatus, Stats } from '../types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
});

export const ticketsApi = {
  // Employee – summary list
  listPublic: () => api.get<TicketSummary[]>('/tickets').then(r => r.data),

  // IT – full list with optional filter
  listForIt: (status?: string) =>
    api.get<Ticket[]>(`/tickets/it${status && status !== 'all' ? `?status=${encodeURIComponent(status)}` : ''}`)
       .then(r => r.data),

  getById: (id: number) => api.get<Ticket>(`/tickets/${id}`).then(r => r.data),

  create: (formData: FormData) =>
    api.post<Ticket>('/tickets', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then(r => r.data),

  updateStatus: (id: number, status: TicketStatus) =>
    api.patch<Ticket>(`/tickets/${id}/status`, { status }).then(r => r.data),

  stats: () => api.get<Stats>('/tickets/stats/summary').then(r => r.data),
};

export const FILE_BASE =
  import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:4000';