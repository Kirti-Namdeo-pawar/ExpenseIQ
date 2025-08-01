import { Component, Input, OnChanges, SimpleChanges,EventEmitter,Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { deleteDoc, doc } from '@angular/fire/firestore';
import { Firestore } from '@angular/fire/firestore';
@Component({
  selector: 'app-expense-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './expense-table.html',
  styleUrl: './expense-table.css'
})
export class ExpenseTable {
  @Input() expenses: any[] = [];
   @Output() edit = new EventEmitter<any>();
  filteredExpenses: any[] = [];
  totalIncome = 0;
  totalExpense = 0;

  currentMonth = new Date().getMonth();
  currentYear = new Date().getFullYear();

  constructor(private router: Router,private firestore: Firestore) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['expenses']) {
      this.filterByMonth();
    }
  }

  get currentMonthName(): string {
    return new Date(this.currentYear, this.currentMonth).toLocaleString('default', {
      month: 'long',
      year: 'numeric',
    });
  }

  filterByMonth() {
    this.filteredExpenses = this.expenses.filter(item =>
      item.dateObj.getMonth() === this.currentMonth &&
      item.dateObj.getFullYear() === this.currentYear
    );

    this.totalIncome = this.filteredExpenses
      .filter(e => e.type?.toLowerCase() === 'income')
      .reduce((sum, e) => sum + Number(e.amount || 0), 0);

    this.totalExpense = this.filteredExpenses
      .filter(e => e.type?.toLowerCase() !== 'income')
      .reduce((sum, e) => sum + Number(e.amount || 0), 0);
  }

  prevMonth() {
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }
    this.filterByMonth();
  }

  nextMonth() {
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }
    this.filterByMonth();
  }

deleteExpense(id: string) {
    const confirmDelete = confirm('Are you sure you want to delete this expense?');
    if (confirmDelete) {
      const expenseRef = doc(this.firestore, 'expenses', id);
      deleteDoc(expenseRef)
        .then(() => alert('Expense deleted successfully!'))
        .catch(err => alert('Error deleting expense: ' + err.message));
    }
  }
  editExpense(expense: any) {
    this.edit.emit(expense); // 👈 Send data to parent (MainExpense)
  }
 
}
