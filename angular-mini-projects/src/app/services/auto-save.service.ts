import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AutoSaveService {

  constructor(
    private http:HttpClient
  ) { }

  private apiUrl = 'https://jsonplaceholder.typicode.com/posts'

  saveChange(note:string):Observable<any>{
    return this.http.post(this.apiUrl,{
      content:note,
      updatedAt:new Date()
    })

  }
}
