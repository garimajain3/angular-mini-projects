import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, mergeMap, switchMap, takeUntil, tap } from 'rxjs';
import { AutoSaveService } from '../services/auto-save.service';
import { Subject } from 'rxjs';


@Component({
  selector: 'app-auto-save-debounce',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './auto-save-debounce.component.html',
  styleUrl: './auto-save-debounce.component.css'
})
export class AutoSaveDebounceComponent {

  status:'typing' | 'saving' | 'saved' = 'typing'
  noteControl = new FormControl('')
  private destroy$ = new Subject<void>();

  private autoSaveService = inject(AutoSaveService)

  

  ngOnInit(){

    this.noteControl.valueChanges.pipe(
      tap((value)=>{
        console.log("typing",value)
        this.status = 'typing'
      }),
      debounceTime(800),
      distinctUntilChanged(),
      tap((value)=>{
        console.log("saving",value)
this.status = 'saving'
      }),
      
      switchMap((value)=>this.autoSaveService.saveChange(value || '')
      ),
      takeUntil(this.destroy$)



      )
    .subscribe(()=>{
      this.status = 'saved'
    })

  }

  ngOnDestroy() {
  this.destroy$.next();
  this.destroy$.complete();
}




}
