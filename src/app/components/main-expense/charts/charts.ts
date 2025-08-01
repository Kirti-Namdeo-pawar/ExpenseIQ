import { Component, Input, OnChanges } from '@angular/core';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  PieController,
  ArcElement,ChartDataset,ChartType
} from 'chart.js';

Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  PieController,
  ArcElement
);
@Component({
  selector: 'app-charts',
  standalone: true,
  imports: [CommonModule,BaseChartDirective],
  templateUrl: './charts.html',
  styleUrl: './charts.css'
})
export class Charts implements OnChanges {
  @Input() expenses: any[] = [];

  barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [
      { data: [], label: 'Income', backgroundColor: '#28a745' },
      { data: [], label: 'Expense', backgroundColor: '#dc3545' }
    ]
  };

  barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
    }
  };
// Chart 4 - Income vs Expense vs Savings Bar Chart
summaryLabels: string[] = [];
summaryChartType: ChartType = 'bar';
summaryChartData: ChartDataset[] = [];
summaryChartOptions: ChartOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
    },
    title: {
      display: true,
      text: '📊 Income vs Expense vs Savings (3 Months)'
    }
  }
};
// Chart 3 - Payment Method Usage
paymentLabels: string[] = [];
paymentChartType: ChartType = 'pie';
paymentChartData: ChartDataset[] = [];
paymentChartOptions: ChartOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
    },
    title: {
      display: true,
      text: '💳 Payment Method Usage'
    }
  }
};

  ngOnChanges() {
    const summary: any = {};
    this.expenses.forEach(e => {
      const month = new Date(e.date).toLocaleString('default', { month: 'short', year: 'numeric' });
      if (!summary[month]) summary[month] = { income: 0, expense: 0 };
      const amt = Number(e.amount || 0);
      if (e.type?.toLowerCase() === 'income') {
        summary[month].income += amt;
      } else {
        summary[month].expense += amt;
      }
    });

    const sortedMonths = Object.keys(summary).slice(-3); // Last 3 months
    this.barChartData.labels = sortedMonths;
    this.barChartData.datasets[0].data = sortedMonths.map(m => summary[m].income);
    this.barChartData.datasets[1].data = sortedMonths.map(m => summary[m].expense);
    this.prepareTypeChart();
      this.preparePaymentChart();
  this.prepareSummaryChart();
  }



  typeLabels: string[] = [];
  typeData: number[] = [];

  typeChart: ChartConfiguration<'pie'> = {
    type: 'pie',
    data: {
      labels: this.typeLabels,
      datasets: [{
        data: this.typeData,
        backgroundColor: [
          '#FF6384', '#36A2EB', '#FFCE56',
          '#9966FF', '#4BC0C0', '#FF9F40',
          '#C9CBCF', '#D4A5A5', '#7ED6DF', '#F8EFBA'
        ]
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'right'
        },
        title: {
          display: true,
          text: 'Expense Types Distribution'
        }
      }
    }
  };


  prepareTypeChart() {
    const typeMap = new Map<string, number>();
    for (const exp of this.expenses) {
      if (exp.type && exp.type.toLowerCase() !== 'income') {
        typeMap.set(exp.type, (typeMap.get(exp.type) || 0) + Number(exp.amount));
      }
    }

    this.typeLabels = Array.from(typeMap.keys());
    this.typeData = Array.from(typeMap.values());

    // Update chart
    this.typeChart.data.labels = this.typeLabels;
    this.typeChart.data.datasets[0].data = this.typeData;
  }
  prepareSummaryChart() {
  const now = new Date();
  const lastThreeMonths = [];

  for (let i = 2; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = date.toLocaleString('default', { month: 'short', year: 'numeric' });
    lastThreeMonths.push({ key, month: date.getMonth(), year: date.getFullYear() });
  }

  const incomeData: number[] = [];
  const expenseData: number[] = [];
  const savingsData: number[] = [];

  lastThreeMonths.forEach(({ month, year }) => {
    const monthExpenses = this.expenses.filter(e => {
      const d = new Date(e.date);
      return d.getMonth() === month && d.getFullYear() === year;
    });

    let income = 0, expense = 0;

    monthExpenses.forEach(e => {
      const amt = Number(e.amount || 0);
      if (e.type?.toLowerCase() === 'income') income += amt;
      else expense += amt;
    });

    incomeData.push(income);
    expenseData.push(expense);
    savingsData.push(income - expense);
  });

  this.summaryLabels = lastThreeMonths.map(m => m.key);

  this.summaryChartData = [
    { label: 'Income', data: incomeData, backgroundColor: 'rgba(75,192,192,0.7)' },
    { label: 'Expense', data: expenseData, backgroundColor: 'rgba(255,99,132,0.7)' },
    { label: 'Savings', data: savingsData, backgroundColor: 'rgba(255,206,86,0.7)' }
  ];
}
preparePaymentChart() {
  const methodTotals: Record<string, number> = {};

  this.expenses.forEach(exp => {
    const method = exp.paymentMethod || 'Unknown';
    const amount = Number(exp.amount || 0);

    // Only count as expense (exclude income)
    if (exp.type?.toLowerCase() !== 'income') {
      methodTotals[method] = (methodTotals[method] || 0) + amount;
    }
  });

  const labels = Object.keys(methodTotals);
  const data = Object.values(methodTotals);

  this.paymentLabels = labels;
  this.paymentChartData = [{
    data: data,
    backgroundColor: ['#4caf50', '#2196f3', '#ff9800', '#9c27b0'],
    label: 'Payment Distribution'
  }];
}

}
