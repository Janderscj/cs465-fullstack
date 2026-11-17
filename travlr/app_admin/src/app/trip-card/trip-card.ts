import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthenticationService } from '../services/authentication';
import { Router } from '@angular/router';
import { Trip } from '../models/tripModel';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css',
})
export class TripCard implements OnInit {
  @Input('trip') trip: any;

  constructor(
    private router: Router,
    private authentication: AuthenticationService,
  ) {}

  ngOnInit(): void {}

  public editTrip(trip: Trip) {
    localStorage.removeItem('editTrip');
    localStorage.setItem('editTrip', JSON.stringify(trip));
    this.router.navigate(['/edit-trip']);
  }
  public isLoggedIn(): boolean {
    return this.authentication.isLoggedIn();
  }
}
