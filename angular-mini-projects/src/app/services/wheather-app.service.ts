import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs';
import { WheatherApp } from '../models/wheather-app';
import { HttpClient } from '@angular/common/http';
import { response } from 'express';


@Injectable({
  providedIn: 'root'
})
export class WheatherAppService {

  private baseUrl = 'http://api.weatherstack.com/current';
  private apiKey = 'f300544d5cbcb5066d9571145e25c018';

  constructor() { }

  http = inject(HttpClient)

  getWheather(city:string):Observable<WheatherApp>{
    return this.http.get<any>(`${this.baseUrl}?access_key=${this.apiKey}&query=${city}`).pipe(
      map(response=>{


return {
            city: response.location.name,
            temperature: response.current.temperature,
            condition: response.current.weather_descriptions[0],
            humidity: response.current.humidity,
            windSpeed: response.current.wind_speed
          };

      })
    )
  }
}
