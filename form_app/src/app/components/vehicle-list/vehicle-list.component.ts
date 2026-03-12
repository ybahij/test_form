import { Component, OnInit, OnDestroy, ViewChild, AfterViewInit } from '@angular/core';
import { VehicleService, Vehicle } from '../../services/vehicle.service';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { Subscription } from 'rxjs';
import { AddVehicleDialogComponent } from '../add-vehicle-dialog/add-vehicle-dialog.component';

@Component({
  selector: 'app-vehicle-list',
  templateUrl: './vehicle-list.component.html',
  styleUrls: ['./vehicle-list.component.css']
})
export class VehicleListComponent implements OnInit, OnDestroy, AfterViewInit {
  dataSource = new MatTableDataSource<Vehicle>([]);
  displayedColumns: string[] = ['plate', 'make', 'model', 'type', 'status', 'fuelCost', 'maintenanceCost', 'actions'];
  viewMode: 'table' | 'cards' = 'table';
  private subscription: Subscription = new Subscription();

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private vehicleService: VehicleService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.subscription.add(
      this.vehicleService.vehicles$.subscribe(data => {
        this.dataSource.data = data;
      })
    );
    this.vehicleService.fetchVehicles().subscribe();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  openAddVehicleDialog(): void {
    const dialogRef = this.dialog.open(AddVehicleDialogComponent, {
      width: '500px',
      panelClass: 'pro-dialog-panel'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        // Data refreshes automatically inside VehicleService
        console.log('Vehicle added successfully.');
      }
    });
  }

  deleteVehicle(id: number): void {
    this.vehicleService.deleteVehicle(id).subscribe(() => {
      console.log('Vehicle deleted successfully.');
    });
  }

  editVehicle(vehicle: Vehicle): void {
    const dialogRef = this.dialog.open(AddVehicleDialogComponent, {
      width: '500px',
      panelClass: 'pro-dialog-panel',
      data: vehicle
    });
    
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Vehicle updated successfully.');
      }
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
