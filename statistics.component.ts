import { Component, OnInit } from '@angular/core';
import { TicketService } from '../services/ticket.service';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [],
  templateUrl: './statistics.component.html',
  styleUrl: './statistics.component.css'
})
export class StatisticsComponent implements OnInit {
  stats: { open: number; closed: number } = { open: 0, closed: 0 };

  constructor(private ticketService: TicketService) {}

  ngOnInit(): void {
    this.stats = this.ticketService.getStats();
  }
}
