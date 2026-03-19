import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-account-security-dialog',
  templateUrl: './account-security-dialog.component.html',
  styleUrls: ['./account-security-dialog.component.css']
})
export class AccountSecurityDialogComponent implements OnInit {
  passwordForm: FormGroup;
  twoFactorEnabled = false;
  
  recentActivity = [
    { device: 'Web Browser (Chrome) - Windows', location: 'New York, US', date: new Date(), ip: '192.168.1.1' },
    { device: 'Fleet Mobile App - iPhone 13', location: 'Los Angeles, US', date: new Date(Date.now() - 86400000), ip: '172.16.0.45' },
    { device: 'Web Browser (Safari) - MacOS', location: 'New York, US', date: new Date(Date.now() - 172800000), ip: '192.168.1.5' }
  ];

  constructor(private fb: FormBuilder) {
    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required]
    }, { validator: this.passwordMatchValidator });
  }

  ngOnInit(): void {}

  passwordMatchValidator(g: FormGroup) {
    const newPass = g.get('newPassword')?.value;
    const confirmPass = g.get('confirmPassword')?.value;
    return newPass === confirmPass ? null : { 'mismatch': true };
  }

  savePassword() {
    if (this.passwordForm.valid) {
      console.log('Password saved successfully');
      this.passwordForm.reset();
    }
  }

  toggle2FA() {
    this.twoFactorEnabled = !this.twoFactorEnabled;
    console.log('2FA Status:', this.twoFactorEnabled);
  }
}
