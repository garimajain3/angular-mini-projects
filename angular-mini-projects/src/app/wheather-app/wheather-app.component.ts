import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { WheatherAppService } from '../services/wheather-app.service';
import { WheatherApp } from '../models/wheather-app';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wheather-app',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './wheather-app.component.html',
  styleUrl: './wheather-app.component.css'
})
export class WheatherAppComponent {

  constructor(){

  }
  private getwheatherservice = inject(WheatherAppService)

  cityName:string = ''
  wheatherData!:WheatherApp
  isLoading = false
  errorMessage =  ''

  getWheather(){
    if(!this.cityName) return

    this.isLoading = true
    this.errorMessage = ''

    this.getwheatherservice.getWheather(this.cityName).subscribe({
      next:(data)=>{
        this.wheatherData = data;
        this.isLoading= false
      },
      error:()=>{
        this.errorMessage = "city not found"
        this.isLoading = false
      }
    })
  }

}
