import { CommonModule, JsonPipe, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from "@angular/forms";

@Component({
  selector: 'app-forms-playground',
  standalone: true,
  imports: [FormsModule, JsonPipe, NgIf,CommonModule, ReactiveFormsModule],
  templateUrl: './forms-playground.component.html',
  styleUrl: './forms-playground.component.css'
})
export class FormsPlaygroundComponent {

  reactiveForm=new FormGroup({

    name:new FormControl('',[Validators.required,Validators.minLength(3)]),
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.pattern('^(?=.*[A-Z])(?=.*[0-9]).*$')
    ]),
    gender: new FormControl('', Validators.required),

    terms: new FormControl(false, Validators.requiredTrue),
    skills: new FormArray([])

  })

  

  

  get skills(){
    return this.reactiveForm.get('skills') as FormArray

  }

  addSkills(){
    this.skills.push(new FormControl('',Validators.required))
  }

  removeSkill(index:number){
    this.skills.removeAt(index)
  }



  submitForm(form:any){
    console.log("values of form",form.value)

  }

  submit(){

    

    console.log("values submitted")
    console.log(this.reactiveForm.valid)
    console.log(this.reactiveForm.value)

  }

}
