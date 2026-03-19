import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface Trip {
  id?: number;
  vehicleId: number;
  origin: string;
  destination: string;
  distanceKm: number;
  startDate: string;
  endDate: string;
  departureTime: string;
  recurringDays: string[];
  driverName: string;
  cargoType: string;
  loadWeightKg: number;
  notes: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class TripService {
  private apiUrl = 'http://localhost:3000/api/trips';
  
  private tripsSubject = new BehaviorSubject<Trip[]>([]);
  public trips$ = this.tripsSubject.asObservable();

  constructor(private http: HttpClient) { }

  fetchTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.apiUrl).pipe(
      tap(trips => this.tripsSubject.next(trips))
    );
  }

  addTrip(trip: Partial<Trip>): Observable<Trip> {
    return this.http.post<Trip>(this.apiUrl, trip).pipe(
      tap(newTrip => {
        const currentTrips = this.tripsSubject.value;
        this.tripsSubject.next([...currentTrips, newTrip]);
      })
    );
  }
}
