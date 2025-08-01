import { Component, OnInit } from '@angular/core';
import { Firestore, collection, collectionData } from '@angular/fire/firestore';
import { CommonModule } from '@angular/common';
import { ExpenseTable } from './expense-table/expense-table';
import { Charts } from './charts/charts';
//import { Router, RouterEvent, RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { AddExpense } from '../add-expense';
import { Profile } from '../profile/profile';
declare var bootstrap: any;
@Component({
  selector: 'app-main-expense',
  imports: [ExpenseTable,Charts,CommonModule,AddExpense,Profile],
  templateUrl: './main-expense.html',
  styleUrl: './main-expense.css'
})
export class MainExpense {
 allExpenses: any[] = [];

  constructor(private firestore: Firestore,private router: Router) {}

  ngOnInit(): void {
    const expensesRef = collection(this.firestore, 'expenses');
    collectionData(expensesRef, { idField: 'id' }).subscribe((data: any[]) => {
      this.allExpenses = data.map(item => ({
        ...item,
        dateObj: new Date(item.date)
      }));
      console.log('✅ Data from Firestore (MainExpense):', this.allExpenses);
    });
  }
   navigateToAdd() {
    this.router.navigate(['/add-expense']);
  }
   
}
