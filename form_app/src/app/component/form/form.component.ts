import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';


@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent implements OnInit {

  myform !: FormGroup;
  constructor(private fb: FormBuilder, public dialogRef: MatDialogRef<FormComponent>) { }

  ngOnInit(): void {
    this.myform = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3), Validators.pattern('^[a-zA-Z ]+$')]],
      description: ['', [Validators.required, Validators.minLength(5)]]
    })
  }

  onSubmit() {
    if (this.myform.valid) {
      console.log(this.myform.value);
      alert('Form submitted successfully!');
      this.myform.reset();
      this.dialogRef.close();
    } else {
      alert('Please fill out the form correctly before submitting.');
    }
  }

}
