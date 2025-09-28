import { Routes } from '@angular/router';
import { AddTicketComponent } from './add-ticket/add-ticket.component';
import { FilterTicketsComponent } from './filter-tickets/filter-tickets.component';
import { StatisticsComponent } from './statistics/statistics.component';
import { TicketListComponent } from './ticket-list/ticket-list.component';

export const routes: Routes = [
  { path: '', redirectTo: '/list', pathMatch: 'full' },
  { path: 'list', component: TicketListComponent },
  { path: 'add', component: AddTicketComponent },
  { path: 'filter', component: FilterTicketsComponent },
  { path: 'stats', component: StatisticsComponent },
];
