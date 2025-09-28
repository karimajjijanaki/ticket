import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ticket } from '../models/ticket.model';
import { TicketService } from '../services/ticket.service';

@Component({
  selector: 'app-filter-tickets',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './filter-tickets.component.html',
  styleUrl: './filter-tickets.component.css'
})
export class FilterTicketsComponent implements OnInit {
  selectedPriority: string = '';
  selectedUser: string = '';
  filteredTickets: Ticket[] = [];

  constructor(private ticketService: TicketService) {}

  ngOnInit(): void {
    this.ticketService.getTickets().subscribe(t => this.filteredTickets = t);
  }

  applyFilter() {
    this.ticketService.getTicketsByFilter(this.selectedPriority, this.selectedUser).subscribe(t => this.filteredTickets = t);
  }
}
