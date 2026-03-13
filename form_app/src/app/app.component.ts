import { Component, OnInit } from '@angular/core';
import { FormComponent } from './component/form/form.component';
import { MatDialog } from '@angular/material/dialog';
import { FormControl } from '@angular/forms';
import { VehicleService, Vehicle } from './services/vehicle.service';
import { Observable, combineLatest } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { VehicleDetailsDialogComponent } from './components/vehicle-details-dialog/vehicle-details-dialog.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'form_app';
  isToggled = true;
  isHovered = false;

  searchControl = new FormControl('');
  filteredVehicles$!: Observable<Vehicle[]>;

  constructor(
    public dialog: MatDialog,
    private vehicleService: VehicleService
  ) {}

  ngOnInit() {
    this.vehicleService.fetchVehicles().subscribe();

    this.filteredVehicles$ = combineLatest([
      this.searchControl.valueChanges.pipe(startWith('')),
      this.vehicleService.vehicles$
    ]).pipe(
      map(([value, vehicles]) => {
        const filterValue = (typeof value === 'string' ? value : '').toLowerCase();
        return vehicles.filter(v =>
          v.make.toLowerCase().includes(filterValue) ||
          v.model.toLowerCase().includes(filterValue) ||
          v.plate.toLowerCase().includes(filterValue)
        );
      })
    );
  }

  toggleSidenav() {
    this.isToggled = !this.isToggled;
  }

  onMouseEnter() {
    this.isHovered = true;
  }

  onMouseLeave() {
    this.isHovered = false;
  }

  get isExpanded(): boolean {
    return this.isToggled || this.isHovered;
  }

  openVehicleDetails(vehicle: Vehicle) {
    this.dialog.open(VehicleDetailsDialogComponent, {
      width: '600px',
      data: vehicle,
      maxHeight: '90vh',
      panelClass: 'pro-dialog-panel'
    });
    this.searchControl.setValue('');
  }

  openDialog() {
    this.dialog.open(FormComponent, {
      width: 'auto',
      height: 'auto',
      maxHeight: '95vh',
      panelClass: 'pro-dialog-panel',
    });
  }
}