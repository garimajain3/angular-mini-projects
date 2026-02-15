import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor() {}

  private route = inject(Router);

  private USER_KEY = 'user';
  private USER_TOKEN = 'token';

  signup(user: { email: string; password: string }) {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    return true;
  }

  // LOGIN
  login(email: string, password: string): boolean {
    const storedUser = localStorage.getItem(this.USER_KEY);

    if (!storedUser) {
      return false;
    }

    const user = JSON.parse(storedUser);

    if (user.email === email && user.password === password) {
      localStorage.setItem(this.USER_TOKEN, 'fake-jwt-token');
      this.route.navigate(['/dashboard']);
      return true;
    }

    return false;
  }

  // LOGOUT
  logout() {
    localStorage.removeItem(this.USER_TOKEN);
    this.route.navigate(['/login']);
  }

  // CHECK LOGIN
  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.USER_TOKEN);
  }
}
