import { Component, signal } from '@angular/core';
import { sign } from 'crypto';
import { resourceUsage } from 'process';

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [],
  templateUrl: './calculator.component.html',
  styleUrl: './calculator.component.css'
})
export class CalculatorComponent {

  display = signal('')
 previousValue = signal<number|null>(null)
 operator = signal<string|null>(null)
 currentValue = signal('');   

  pressNumber(val:string){
this.display.set(this.display()+val)

  }


  pressOperator(op:string){

    this.previousValue.set(Number(this.display()))
    this.operator.set(op)
    this.display.set('')

  }

  calc(){
    if(!this.operator() ||this.previousValue()===null ){
      return

    }
    const current = Number(this.display())
    let result = 0
    switch(this.operator()){
      case '+':
        result = this.previousValue()! + current
        break
      case '-':
        result = this.previousValue()! - current
        break

      case '*':
        result = this.previousValue()! * current
        break
      case '/':
        result = current !== 0 ? this.previousValue()! / current : 0;
        break

      
    }
    this.display.set(result.toString())
    this.previousValue.set(null)
    this.operator.set(null)
  }

  clear(){
    this.display.set('')
  }


}
