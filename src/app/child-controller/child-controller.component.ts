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
  
  numbers = [0,1,2,3,4,5,6,7,8,9];
  selectedNumber(num : number){
     this.numberSelected.emit(num);
  }

  OnReset(){
    this.resetButton.emit();
  }
}
