import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './home/login/login.component';
import { SignupComponent } from './home/signup/signup.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { CalculatorComponent } from './programs/calculator/calculator.component';
import { TodoListComponent } from './programs/todo-list/todo-list.component';
import { CounterComponent } from './programs/counter/counter.component';
import { authGuard } from './core/auth.guard';
import { ExpenseTrackerComponent } from './expense-tracker/expense-tracker.component';
import { ShoppingCartComponent } from './shopping-cart/shopping-cart.component';
import { NotesAppComponent } from './notes-app/notes-app.component';
import { WheatherAppComponent } from './wheather-app/wheather-app.component';
import { AutoSaveDebounceComponent } from './auto-save-debounce/auto-save-debounce.component';
import { FormsPlaygroundComponent } from './forms-playground/forms-playground.component';
import { ColorPickerComponent } from './color-picker/color-picker.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'signup',
    component: SignupComponent,
  },
  {
    path: 'dashboard',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        component: HomeComponent,
      },
      {
        path: 'calculator',
        component: CalculatorComponent,
      },
      {
        path: 'todo-list',
        component: TodoListComponent,
      },
      {
        path: 'counter',
        component: CounterComponent,
      },
      {
        path:'expense-tracker',
        component:ExpenseTrackerComponent
      },
      {
        path:'shopping-cart',
        component:ShoppingCartComponent
      },
      {
        path:'notes-app',
        component:NotesAppComponent
      },
      {
        path:'wheather-app',
        component:WheatherAppComponent
      },
      {
        path:'auto-save',
        component:AutoSaveDebounceComponent
      },
      {
        path:'forms',
        component:FormsPlaygroundComponent
      },
      {
        path:'color',
        component:ColorPickerComponent
      }
    ],
  },
  {
    path: '**',
    redirectTo: '/login',
  },
];
