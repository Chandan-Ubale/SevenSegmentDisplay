import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-child-controller',
  imports: [FormsModule,CommonModule],
  templateUrl: './child-controller.component.html',
  styleUrl: './child-controller.component.css'
})
export class ChildControllerComponent {
  
  @Output() numberSelected = new EventEmitter<number>();
  @Output() resetButton = new EventEmitter<void>();
  @Output() color = new EventEmitter<string>();
  
  numbers = [0,1,2,3,4,5,6,7,8,9];
  colors: string[] = [
    'Red', 'Green', 'Blue', 'Yellow', 'Orange', 'Purple', 'Cyan', 'Magenta',
    'Pink', 'Brown', 'Black', 'White', 'Gray'
  ];

  selectedNumber(num : number){
     this.numberSelected.emit(num);
  }

  onColorChange(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const color = selectElement.value;
    this.color.emit(color);
  }

  OnReset(){
    this.resetButton.emit();
  }
}
