import { Component, OnInit } from '@angular/core';
import { CommonModule, formatDate } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/tripModel';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css',
})
export class EditTrip implements OnInit {
  public editForm!: FormGroup;
  trip!: Trip;
  submitted = false;
  message: string = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripDataService: TripDataService,
  ) {}

  ngOnInit(): void {
    const savedTrip = localStorage.getItem('editTrip');
    let tripCode: string | undefined;
    if (savedTrip) {
      try {
        const trip: Trip = JSON.parse(savedTrip);
        tripCode = trip?.code;
      } catch (error) {
        console.error('Unable to read the saved trip:', error);
      }
    }
    if (!tripCode) {
      alert("Something wrong, couldn't find where I stashed tripCode!");
      this.router.navigate(['']);
      return;
    }
    console.log('EditTripComponent::ngOnInit');
    console.log('tripcode:' + tripCode);

    this.editForm = this.formBuilder.group({
      _id: ['', Validators.required],
      code: [tripCode, Validators.required],
      name: ['', Validators.required],
      resort: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      perPerson: ['', Validators.required],
      description: ['', Validators.required],
      image: ['', Validators.required],
    });
    this.tripDataService.getTripByCode(tripCode).subscribe({
      next: (value: Trip) => {
        this.trip = value;
        this.editForm.patchValue({
          ...value,
          start: formatDate(value.start, 'yyyy-MM-dd', 'en-US', 'UTC'),
        });
        this.message = 'Trip: ' + tripCode + ' retrieved';
        console.log(this.message);
      },
      error: (error: any) => {
        console.log('Error: ' + error);
      },
    });
  }
  public onSubmit() {
    this.submitted = true;

    if (this.editForm.valid) {
      this.tripDataService.updateTrip(this.editForm.value).subscribe({
        next: (value: any) => {
          console.log('Trip updated successfully');
          this.router.navigate(['/']);
        },
        error: (error: any) => {
          console.log('Error updating trip: ' + error);
        },
      });
    }
  }

  get f() {
    return this.editForm.controls;
  }
}
