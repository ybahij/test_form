import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-user-profile-dialog',
  templateUrl: './user-profile-dialog.component.html',
  styleUrls: ['./user-profile-dialog.component.css']
})
export class UserProfileDialogComponent {
  user = {
    name: 'Fleet Administrator',
    email: 'admin@fleet-tracker.com',
    role: 'System Administrator',
    avatar: 'https://ui-avatars.com/api/?name=Fleet+User&background=3b82f6&color=fff&size=128',
    joinedDate: 'January 2024',
    location: 'New York, USA'
  };

  constructor(
    public dialogRef: MatDialogRef<UserProfileDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private themeService: ThemeService
  ) {}

  onThemeToggle(event: any): void {
    this.themeService.setTheme(event.checked);
  }

  get isDarkMode(): boolean {
    return this.themeService.isDarkMode;
  }

  onClose(): void {
    this.dialogRef.close();
  }
}
