import { Inject, inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/tripModel';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { BROWSER_STORAGE } from '../storage';

@Injectable({
  providedIn: 'root',
})
export class TripDataService {
  constructor(
    private http: HttpClient,
    @Inject(BROWSER_STORAGE) private storage: Storage,
  ) {}
  private url = 'http://localhost:3000/api/trips';
  baseUrl = 'http://localhost:3000/api';

  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.url);
  }

  addTrip(formData: Trip): Observable<Trip> {
    const token = this.storage.getItem('travlr-token');

    if (!token) {
      throw new Error('You must log in before updating a trip.');
    }

    return this.http.put<Trip>(`${this.url}/${formData.code}`, formData, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  getTripByCode(formData: string): Observable<Trip> {
    return this.http.get<Trip>(`${this.url}/${formData}`);
  }

  updateTrip(formData: Trip): Observable<Trip> {
    const token = this.storage.getItem('travlr-token');
    if (!token) {
      throw new Error('You must log in before updating a trip.');
    }

    return this.http.put<Trip>(`${this.url}/${formData.code}`, formData, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  // Call to our /login endpoint, returns JWT
  login(user: User, passwd: string): Observable<AuthResponse> {
    // console.log('Inside TripDataService::login');
    return this.handleAuthAPICall('login', user, passwd);
  }

  // Call to our /register endpoint, creates user and returns JWT
  register(user: User, passwd: string): Observable<AuthResponse> {
    // console.log('Inside TripDataService::register');
    return this.handleAuthAPICall('register', user, passwd);
  }

  // helper method to process both login and register methods
  handleAuthAPICall(endpoint: string, user: User, passwd: string): Observable<AuthResponse> {
    // console.log('Inside TripDataService::handleAuthAPICall');
    let formData = {
      name: user.name,
      email: user.email,
      password: passwd,
    };

    return this.http.post<AuthResponse>(this.baseUrl + '/' + endpoint, formData);
  }
}
