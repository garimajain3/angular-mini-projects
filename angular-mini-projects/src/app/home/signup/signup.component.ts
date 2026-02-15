import { Component ,inject} from '@angular/core';
import { RouterLink, RouterOutlet,Router } from '@angular/router';

import {AuthService} from '../../services/auth.service'
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [RouterLink,RouterOutlet,FormsModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {

  email = '';
  password = '';
  uname = ''

  constructor(
    private authService: AuthService,
    
  ) {}
  private router = inject(Router)

  onSignUp() {
    this.authService.signup({
      email: this.email,
      password: this.password
    });

    alert('Signup successful! Please login.');
    this.router.navigate(['/login']);
  }


}
