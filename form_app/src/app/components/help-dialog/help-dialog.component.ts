import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-help-dialog',
  templateUrl: './help-dialog.component.html',
  styleUrls: ['./help-dialog.component.css']
})
export class HelpDialogComponent {
  guides = [
    {
      title: 'Fleet Management',
      icon: 'directions_car',
      content: 'View and manage your entire fleet in the Vehicle Directory. Add new vehicles using the primary action button.'
    },
    {
      title: 'Route Planning',
      icon: 'map',
      content: 'Schedule and track truck trips. Use the multi-step dialog to define routes, schedules, and recurring days.'
    },
    {
      title: 'Real-time Analytics',
      icon: 'analytics',
      content: 'Monitor performance metrics and fuel efficiency across your fleet with dynamic dashboard charts.'
    }
  ];

  constructor(public dialogRef: MatDialogRef<HelpDialogComponent>) {}

  onClose(): void {
    this.dialogRef.close();
  }
}
