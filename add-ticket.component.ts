import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Ticket } from '../models/ticket.model';
import { TicketService } from '../services/ticket.service';

@Component({
  selector: 'app-add-ticket',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './add-ticket.component.html',
  styleUrl: './add-ticket.component.css'
})
export class AddTicketComponent {
  ticketForm: FormGroup;

  constructor(private fb: FormBuilder, private ticketService: TicketService, private router: Router) {
    this.ticketForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      priority: ['low', Validators.required],
      assignedUser: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.ticketForm.valid) {
      const ticket: Ticket = {
        id: 0, // will be set in service
        title: this.ticketForm.value.title,
        description: this.ticketForm.value.description,
        priority: this.ticketForm.value.priority,
        status: 'open',
        assignedUser: this.ticketForm.value.assignedUser
      };
      this.ticketService.addTicket(ticket);
      this.router.navigate(['/list']);
    }
  }
}
