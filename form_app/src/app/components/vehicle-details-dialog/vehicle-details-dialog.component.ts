import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Vehicle } from '../../services/vehicle.service';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

@Component({
  selector: 'app-vehicle-details-dialog',
  templateUrl: './vehicle-details-dialog.component.html',
  styleUrls: ['./vehicle-details-dialog.component.css']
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

  exportToCSV(): void {
    const filename = `vehicle_${this.data.plate}.csv`;
    const headers = ['Make', 'Model', 'Plate', 'Status', 'Year', 'Fuel Type', 'Odometer', 'Fuel Cost', 'Maintenance Cost'];
    const row = [
      this.data.make,
      this.data.model,
      this.data.plate,
      this.data.status,
      this.data.year || '',
      this.data.fuelType || '',
      this.data.odometer || 0,
      this.data.fuelCost || 0,
      this.data.maintenanceCost || 0
    ];

    const csvContent = [headers.join(','), row.join(',')].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  exportToExcel(): void {
    const filename = `vehicle_${this.data.plate}.xlsx`;
    const data = [{
      'Make': this.data.make,
      'Model': this.data.model,
      'Plate': this.data.plate,
      'Status': this.data.status,
      'Year': this.data.year,
      'Fuel Type': this.data.fuelType,
      'Odometer': this.data.odometer,
      'Fuel Cost': this.data.fuelCost,
      'Maintenance Cost': this.data.maintenanceCost
    }];

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Vehicle Details');
    XLSX.writeFile(workbook, filename);
  }

  exportToPDF(): void {
    const doc = new jsPDF();
    const filename = `vehicle_${this.data.plate}.pdf`;

    doc.setFontSize(20);
    doc.text('Vehicle Details Report', 14, 22);
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30);

    const tableData = [
      ['Property', 'Value'],
      ['Make', this.data.make],
      ['Model', this.data.model],
      ['Plate', this.data.plate],
      ['Status', this.data.status.replace('_', ' ').toUpperCase()],
      ['Year', this.data.year?.toString() || 'N/A'],
      ['Fuel Type', (this.data.fuelType || 'N/A').toUpperCase()],
      ['Odometer', `${this.data.odometer?.toLocaleString() || 0} km`],
      ['Fuel Cost', `$${this.data.fuelCost?.toLocaleString() || 0}`],
      ['Maintenance Cost', `$${this.data.maintenanceCost?.toLocaleString() || 0}`]
    ];

    autoTable(doc, {
      startY: 40,
      head: [tableData[0]],
      body: tableData.slice(1),
      theme: 'striped',
      headStyles: { fillColor: [41, 128, 185], textColor: 255 },
      styles: { cellPadding: 5 }
    });

    doc.save(filename);
  }
}
