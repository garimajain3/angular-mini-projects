import { Component, computed, effect, signal } from '@angular/core';
import { Expense } from '../models/expense';
import { FormsModule } from '@angular/forms';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-expense-tracker',
  standalone: true,
  imports: [FormsModule, BaseChartDirective],
  templateUrl: './expense-tracker.component.html',
  styleUrl: './expense-tracker.component.css',
})
export class ExpenseTrackerComponent {
  expense = signal<Expense[]>([]);
  title = '';
  amount: number | null = null;
  type = signal<'income' | 'expense'>('expense');
  category = 'General';
  editTitle = '';
  editAmount: number | null = null;
  editTextId = signal<number | null>(null);
  editType = signal<'income' | 'expense'>('expense');
  filter = signal<'all' | 'expense' | 'income'>('all');
  searchTitle = signal('');

  totalIncome = computed(() => {
    return this.expense()
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  });

  totalExpense = computed(() => {
    return this.expense()
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  });

  balance = computed(() => {
    return this.totalIncome()! - this.totalExpense()!;
  });

  filteredExpenses = computed(() => {
    const currentFilter = this.filter();
    const search = this.searchTitle().toLowerCase().trim();

    return this.expense().filter((item) => {
      const matchesType = currentFilter === 'all' || item.type === currentFilter;

      const matchesSearch = !search || item.title.toLowerCase().includes(search);

      return matchesType && matchesSearch;
    });
  });

  chartData = computed(() => ({
    labels: ['Income', 'Expense'],
    datasets: [
      {
        data: [this.totalIncome(), this.totalExpense()],
        label: 'Money Flow',
      },
    ],
  }));

  chartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
    },
  };

  constructor() {
    const expenseTask = localStorage.getItem('expenses');
    if (expenseTask) {
      this.expense.set(JSON.parse(expenseTask));
    }

    effect(() => {
      localStorage.setItem('expenses', JSON.stringify(this.expense()));
    });
  }

  addExpense() {
    if (!this.title || !this.amount) return;
    const newExpense: Expense = {
      id: Date.now(),
      title: this.title,
      amount: Number(this.amount),
      type: this.type(),
      category: this.category,
      date: new Date().toLocaleDateString(),
    };

    this.expense.update((list) => [...list, newExpense]);
    console.log(this.expense());
    this.title = '';
    (this.amount = null), (this.category = 'General');
  }

  deleteExpense(id: number) {
    this.expense.update((list) => list.filter((item) => item.id !== id));
  }

  downloadExpenses(){
  const data = JSON.stringify(this.expense(), null, 2);
console.log(data)
  const blob = new Blob([data], { type: 'application/json' });
  const url = window.URL.createObjectURL(blob);
  console.log(url)

  const a = document.createElement('a');
  a.href = url;
  a.download = 'expenses.json';
  a.click();

  window.URL.revokeObjectURL(url);
}


  

  uploadExpenses(event: Event) {
  const input = event.target as HTMLInputElement;
  if (!input.files || input.files.length === 0) return;

  const file = input.files[0];
  const reader = new FileReader();

  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result as string);

      if (Array.isArray(data)) {
        this.expense.set(data);
      } else {
        alert('Invalid file format');
      }
    } catch (error) {
      alert('Invalid JSON file');
    }
  };

  reader.readAsText(file);
}



  editExpense(expense: Expense) {
    this.editTitle = expense.title;
    this.editAmount = expense.amount;
    this.editType.set(expense.type);
    this.editTextId.set(expense.id);
  }

  saveEdit(id: number) {
    const editText = this.editTitle.trim();
    if (!editText) {
      return;
    }

    this.expense.update((list) =>
      list.map((task) =>
        task.id === id
          ? { ...task, title: this.editTitle, amount: this.editAmount!, type: this.editType() }
          : task
      )
    );

    this.cancelEdit();
  }

  cancelEdit() {
    this.editTextId.set(null);
    this.editAmount = null;
    this.editTitle = '';
    this.editType.set('expense');
  }
}
