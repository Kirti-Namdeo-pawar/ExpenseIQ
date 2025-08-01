import { Routes } from '@angular/router';
//import { Auth } from '@angular/fire/auth';
import { Auth } from './auth/auth';
import { AddExpense} from './components/add-expense';
import { App } from './app';
import { Home } from './components/home';
import { MainExpense } from './components/main-expense/main-expense';
import { ExpenseTable } from './components/main-expense/expense-table/expense-table';
import { Profile } from './components/profile/profile';
export const routes: Routes = [
    { path: '', component: Home },
  { path: 'auth', component: Auth },
  { path: 'add-expense', component: AddExpense },
  {path : 'main-expense',component:MainExpense},
  {path: 'expense-table', component:ExpenseTable},
  {path: 'profile', component:Profile}
];
