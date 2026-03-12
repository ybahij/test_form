import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './component/about/about.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { VehicleListComponent } from './components/vehicle-list/vehicle-list.component';
import { DriversComponent } from './components/drivers/drivers.component';
import { RoutesComponent } from './components/routes/routes.component';
import { ServiceLogsComponent } from './components/service-logs/service-logs.component';
import { InventoryComponent } from './components/inventory/inventory.component';
import { SafetyComponent } from './components/safety/safety.component';
import { ComplianceComponent } from './components/compliance/compliance.component';
import { FuelEfficiencyComponent } from './components/fuel-efficiency/fuel-efficiency.component';
import { PerformanceComponent } from './components/performance/performance.component';

const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'fleet', component: VehicleListComponent },
  { path: 'about', component: AboutComponent },
  { path: 'drivers', component: DriversComponent },
  { path: 'routes', component: RoutesComponent },
  { path: 'service-logs', component: ServiceLogsComponent },
  { path: 'inventory', component: InventoryComponent },
  { path: 'safety', component: SafetyComponent },
  { path: 'compliance', component: ComplianceComponent },
  { path: 'fuel-efficiency', component: FuelEfficiencyComponent },
  { path: 'performance', component: PerformanceComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { 
}
