import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import {
  Firestore,
  collection,
  addDoc
} from '@angular/fire/firestore';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-expense',
  standalone: true,
  imports: [ReactiveFormsModule,  CommonModule],
  templateUrl: './add-expense.html',
  styleUrl: './add-expense.css'
})
export class AddExpense {
  expenseForm: FormGroup;

  // 🔁 Dropdown options
  categories = [
    'Food', 'Rent', 'Travel', 'Health', 'Shopping', 'Home',
    'Entertainment', 'Beauty & Clothing', 'Education', 'Insurance', 'Bills', 'Salary' ,'Mutual Funds'
  ];

  types = [
    'Essential', 'Impulsive', 'Emotional', 'Intentional',
    'Aesthetic', 'Regretful', 'Safety', 'Investment', 'Treat', 'Routine/Subscription',
    'Income' // ✅ Add this if you're using 'Income' as a special category
  ];

  paymentMethods = ['Cash', 'Online', 'Card', 'Savings','Checks'];

  constructor(
    private fb: FormBuilder,
    private firestore: Firestore,
    private router: Router
  ) {
    const today = new Date().toISOString().substring(0, 10);

    this.expenseForm = this.fb.group({
      amount: [null, [Validators.required, Validators.min(1)]],
      category: ['', Validators.required],
      paymentMethod: ['', Validators.required],
      type: ['', Validators.required],
      description: [''],
      date: [today, Validators.required],
      time: [this.getCurrentTime()]
    });
  }

  private getCurrentTime(): string {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  }

  async onSubmit() {
    if (this.expenseForm.invalid) return;

    try {
      // ✅ Ensure time & date are valid
      const formData = {
        ...this.expenseForm.value,
        date: this.expenseForm.value.date || new Date().toISOString().substring(0, 10),
        time: this.expenseForm.value.time || this.getCurrentTime()
      };

      await addDoc(collection(this.firestore, 'expenses'), formData);
      alert('✅ Expense added successfully!');

      // ✅ Reset with default values
      this.expenseForm.reset({
        date: new Date().toISOString().substring(0, 10),
        time: this.getCurrentTime()
      });

      // ✅ Navigate only after data is saved
      this.router.navigate(['/main-expense']);
    } catch (error) {
      alert('❌ Error adding expense: ' + (error as any).message);
    }
  }

  // 👀 Form control shortcut
  get f() {
    return this.expenseForm.controls;
  }
}
