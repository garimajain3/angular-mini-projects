import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-color-picker',
  standalone: true,
  imports: [],
  templateUrl: './color-picker.component.html',
  styleUrl: './color-picker.component.css'
})
export class ColorPickerComponent {
  selectedColor = signal('#3498db')

  onColorChange(value:string){
    this.selectedColor.set(value)

  }

  copyColor(){
    navigator.clipboard.writeText(this.selectedColor())
    alert("copy coolor")
  }
}
