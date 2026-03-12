import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Vehicle } from '../../services/vehicle.service';

@Component({
  selector: 'app-vehicle-details-dialog',
  template: '<div>Test</div>',
  styles: []
})
export class VehicleDetailsDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<VehicleDetailsDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Vehicle
  ) {}

  onClose(): void {
    this.dialogRef.close();
  }

  getHealthScore(): number {
    // Mock health score logic
    if (this.data.status === 'on_road') return 95;
    if (this.data.status === 'parked') return 80;
    return 45;
  }
}
