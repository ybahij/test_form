import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HighchartsChartModule } from 'highcharts-angular';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormComponent } from './component/form/form.component';
import { AboutComponent } from './component/about/about.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatTabsModule } from '@angular/material/tabs';
import { VehicleListComponent } from './components/vehicle-list/vehicle-list.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { HttpClientModule } from '@angular/common/http';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatMenuModule } from '@angular/material/menu';
import { VehicleDetailsDialogComponent } from './components/vehicle-details-dialog/vehicle-details-dialog.component';
import { AddVehicleDialogComponent } from './components/add-vehicle-dialog/add-vehicle-dialog.component';
import { DriversComponent } from './components/drivers/drivers.component';
import { RoutesComponent } from './components/routes/routes.component';
import { ServiceLogsComponent } from './components/service-logs/service-logs.component';
import { InventoryComponent } from './components/inventory/inventory.component';
import { SafetyComponent } from './components/safety/safety.component';
import { ComplianceComponent } from './components/compliance/compliance.component';
import { FuelEfficiencyComponent } from './components/fuel-efficiency/fuel-efficiency.component';
import { PerformanceComponent } from './components/performance/performance.component';

@NgModule({
  declarations: [
    AppComponent,
    FormComponent,
    AboutComponent,
    VehicleListComponent,
    DashboardComponent,
    AddVehicleDialogComponent,
    DriversComponent,
    RoutesComponent,
    ServiceLogsComponent,
    InventoryComponent,
    SafetyComponent,
    ComplianceComponent,
    FuelEfficiencyComponent,
    PerformanceComponent,
    VehicleDetailsDialogComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatCardModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatSidenavModule,
    MatTabsModule,
    HttpClientModule,
    MatTableModule,
    MatToolbarModule,
    MatListModule,
    MatSelectModule,
    MatPaginatorModule,
    HighchartsChartModule,
    MatExpansionModule,
    MatAutocompleteModule,
    MatMenuModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
