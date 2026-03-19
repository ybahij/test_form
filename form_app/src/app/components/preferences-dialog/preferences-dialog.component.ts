import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-preferences-dialog',
  templateUrl: './preferences-dialog.component.html',
  styleUrls: ['./preferences-dialog.component.css']
})
export class PreferencesDialogComponent implements OnInit {
  languages = [
    { value: 'en', label: 'English (US)' },
    { value: 'es', label: 'Español' },
    { value: 'fr', label: 'Français' },
    { value: 'de', label: 'Deutsch' }
  ];

  timezones = [
    { value: 'UTC-5', label: 'Eastern Time (ET)' },
    { value: 'UTC-6', label: 'Central Time (CT)' },
    { value: 'UTC-8', label: 'Pacific Time (PT)' },
    { value: 'UTC+1', label: 'Central European Time (CET)' }
  ];

  selectedLanguage = 'en';
  selectedTimezone = 'UTC-5';
  useMetric = true;
  emailNotifications = true;
  compactView = false;

  constructor() { }

  ngOnInit(): void {}

  savePreferences() {
    console.log('Preferences saved:', {
      language: this.selectedLanguage,
      timezone: this.selectedTimezone,
      metric: this.useMetric,
      notifications: this.emailNotifications,
      compact: this.compactView
    });
  }
}
