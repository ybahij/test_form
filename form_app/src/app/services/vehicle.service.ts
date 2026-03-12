import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface Vehicle {
  id: number;
  type: 'car' | 'truck';
  plate: string;
  status: 'on_road' | 'in_maintenance' | 'parked';
  make: string;
  model: string;
  fuelCost: number;
  maintenanceCost: number;
  year?: number;
  vin?: string;
  color?: string;
  engineCapacity?: string;
  fuelType?: 'petrol' | 'diesel' | 'electric' | 'hybrid';
  transmission?: 'manual' | 'automatic';
  odometer?: number;
  insuranceExpiry?: string;
  notes?: string;
}

export interface VehicleSummary {
  totalVehicles: number;
  totalCars: number;
  totalTrucks: number;
  statusCounts: {
      on_road: number;
      in_maintenance: number;
      parked: number;
  };
  costs: {
      fuel: number;
      maintenance: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class VehicleService {
  private apiUrl = 'http://localhost:3000/api/vehicles';
  
  private vehiclesSubject = new BehaviorSubject<Vehicle[]>([]);
  public vehicles$ = this.vehiclesSubject.asObservable();

  private summarySubject = new BehaviorSubject<VehicleSummary | null>(null);
  public summary$ = this.summarySubject.asObservable();

  constructor(private http: HttpClient) { }

  fetchVehicles(): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(this.apiUrl).pipe(
      tap(vehicles => this.vehiclesSubject.next(vehicles))
    );
  }

  fetchSummary(): Observable<VehicleSummary> {
    return this.http.get<VehicleSummary>(`${this.apiUrl}/summary`).pipe(
      tap(summary => this.summarySubject.next(summary))
    );
  }

  // Helper method to poll data periodically if needed
  startPolling(intervalMs: number = 5000) {
    this.refreshData();
    setInterval(() => this.refreshData(), intervalMs);
  }

  addVehicle(vehicle: Partial<Vehicle>): Observable<Vehicle> {
    return this.http.post<Vehicle>(this.apiUrl, vehicle).pipe(
      tap(() => {
        // Refresh both lists to ensure accurate summary data
        this.refreshData();
      })
    );
  }

  deleteVehicle(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.refreshData();
      })
    );
  }

  updateVehicle(id: number, vehicle: Partial<Vehicle>): Observable<Vehicle> {
    return this.http.put<Vehicle>(`${this.apiUrl}/${id}`, vehicle).pipe(
      tap(() => {
        this.refreshData();
      })
    );
  }

  private refreshData() {
    this.fetchVehicles().subscribe();
    this.fetchSummary().subscribe();
  }
}
