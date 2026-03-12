import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { VehicleService, VehicleSummary, Vehicle } from '../../services/vehicle.service';
import { Subscription } from 'rxjs';
import * as Highcharts from 'highcharts';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy, AfterViewInit {
  summary: VehicleSummary | null = null;
  vehicles: Vehicle[] = [];
  loading: boolean = true;
  private subscription: Subscription = new Subscription();
  private viewInitialized = false;

  Highcharts: typeof Highcharts = Highcharts;
  
  statusChartOptions: Highcharts.Options = {};

  constructor(private vehicleService: VehicleService) { }

  ngOnInit(): void {
    this.subscription.add(
      this.vehicleService.summary$.subscribe(data => {
        this.summary = data;
      })
    );

    this.subscription.add(
      this.vehicleService.vehicles$.subscribe(data => {
        this.vehicles = data;
        if (this.vehicles && this.vehicles.length > 0) {
          this.renderChart();
        }
      })
    );
    
    // Trigger initial fetch
    this.loading = true;
    this.vehicleService.fetchSummary().subscribe();
    this.vehicleService.fetchVehicles().subscribe({
      next: () => this.loading = false,
      error: () => this.loading = false
    });
  }

  ngAfterViewInit(): void {
    this.viewInitialized = true;
    if (this.vehicles && this.vehicles.length > 0) {
      this.renderChart();
    }
  }

  renderChart(): void {
    if (!this.viewInitialized || !document.getElementById('chart')) {
      return;
    }
    const statusCount = this.vehicles.reduce((acc: Record<string, number>, car) => {
      const status = car.status || 'Unknown';
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {});

    // Prepare series data for the pie chart with proper typing
    const seriesData: Highcharts.PointOptionsObject[] = Object.entries(statusCount).map(([status, count]) => ({
      name: status,
      y: count as number,
    }));

    const statusSeries: any = {
      type: 'pie',
      name: 'Status',
      colorByPoint: true,
      data: seriesData,
    };

    Highcharts.chart('chart', {
      chart: {
        type: 'pie',
        backgroundColor: 'transparent'
      },
      title: {
        text: 'Car Status Distribution',
        style: { color: 'var(--text-primary)' }
      },
      tooltip: {
        pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>'
      },
      accessibility: {
        point: {
          valueSuffix: '%'
        }
      },
      plotOptions: {
        pie: {
          allowPointSelect: true,
          cursor: 'pointer',
          dataLabels: {
            enabled: true,
            format: '<b>{point.name}</b>: {point.percentage:.1f} %'
          }
        }
      },
      series: [statusSeries],
    } as any);
  }


  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
