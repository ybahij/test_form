import { Component, OnInit } from '@angular/core';
import * as Highcharts from 'highcharts';
import { ProductService, ProductSummary } from '../../services/product.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  summary: ProductSummary | null = null;
  Highcharts: typeof Highcharts = Highcharts;
  
  chartOptions: Highcharts.Options = {
    title: { text: 'Weekly Revenue' },
    xAxis: { categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
    yAxis: { title: { text: 'Revenue ($)' } },
    series: [{
      type: 'areaspline',
      name: 'Revenue',
      data: [1200, 1900, 1500, 2200, 2800, 3100, 3800],
      color: '#3b82f6',
      fillColor: {
        linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
        stops: [
          [0, 'rgba(59, 130, 246, 0.5)'],
          [1, 'rgba(59, 130, 246, 0.0)']
        ]
      }
    }],
    credits: { enabled: false }
  };

  categoryChartOptions: Highcharts.Options = {
    chart: { type: 'pie' },
    title: { text: 'Products by Category' },
    series: [{
      type: 'pie',
      name: 'Products',
      data: []
    }],
    credits: { enabled: false }
  };

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.productService.summary$.subscribe(summary => {
      this.summary = summary;
      if (summary) {
        const pieData = Object.keys(summary.categories).map(key => ({
          name: key,
          y: summary.categories[key]
        }));
        this.categoryChartOptions = {
          ...this.categoryChartOptions,
          series: [{ type: 'pie', name: 'Products', data: pieData }]
        };
      }
    });
  }

  get totalRevenue(): number {
    return 16500; // Mock total for week
  }
}
