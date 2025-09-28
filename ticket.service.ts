import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Ticket } from '../models/ticket.model';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  private tickets: Ticket[] = [
    { id: 1, title: 'Login Issue', description: 'User cannot log in', priority: 'high', status: 'open', assignedUser: 'Alice' },
    { id: 2, title: 'Bug in Dashboard', description: 'Dashboard not loading', priority: 'medium', status: 'closed', assignedUser: 'Bob' },
    { id: 3, title: 'Feature Request', description: 'Add dark mode', priority: 'low', status: 'open', assignedUser: 'Charlie' },
    { id: 4, title: 'Server Down', description: 'Server unresponsive', priority: 'high', status: 'closed', assignedUser: 'Alice' },
    { id: 5, title: 'UI Glitch', description: 'Button not clickable', priority: 'medium', status: 'open', assignedUser: 'Bob' },
    { id: 6, title: 'Password Reset', description: 'Reset link not working', priority: 'high', status: 'open', assignedUser: 'Charlie' },
    { id: 7, title: 'Performance Issue', description: 'App slow', priority: 'low', status: 'closed', assignedUser: 'Alice' },
    { id: 8, title: 'New User Signup', description: 'Signup form error', priority: 'medium', status: 'open', assignedUser: 'Bob' }
  ];

  private ticketsSubject = new BehaviorSubject<Ticket[]>(this.tickets);

  constructor() { }

  getTickets(): Observable<Ticket[]> {
    return this.ticketsSubject.asObservable();
  }

  addTicket(ticket: Ticket): void {
    ticket.id = this.tickets.length + 1;
    this.tickets.push(ticket);
    this.ticketsSubject.next(this.tickets);
  }

  getTicketsByFilter(priority?: string, user?: string): Observable<Ticket[]> {
    let filtered = this.tickets;
    if (priority) {
      filtered = filtered.filter(t => t.priority === priority);
    }
    if (user) {
      filtered = filtered.filter(t => t.assignedUser === user);
    }
    return new BehaviorSubject<Ticket[]>(filtered).asObservable();
  }

  getStats(): { open: number; closed: number } {
    const open = this.tickets.filter(t => t.status === 'open').length;
    const closed = this.tickets.filter(t => t.status === 'closed').length;
    return { open, closed };
  }
}
