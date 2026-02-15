import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css'
})
export class CounterComponent {

  counts = signal(0)

  inc(){
    this.counts.update(val=>val+1)
  }

  dec(){
    if(this.counts()>0){
      this.counts.update(val=>val-1)
    }
  }

  reset(){
    this.counts.set(0)
  }


}
