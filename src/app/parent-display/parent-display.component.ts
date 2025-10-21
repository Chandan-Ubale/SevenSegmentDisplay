import { Component } from '@angular/core';
import { ChildControllerComponent } from '../child-controller/child-controller.component';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-parent-display',
  imports: [ChildControllerComponent,CommonModule],
  templateUrl: './parent-display.component.html',
  styleUrl: './parent-display.component.css'
})
export class ParentDisplayComponent {
  segments = {a:false,b:false,c:false,d:false,e:false,f:false,g:false};
  selectedColor:string = 'red';
  private numberMap : Record<number,string[]> = {
    0 : ['a','b','c','d','e','f'],
    1 : ['b','c'],
    2 : ['a','b','g','e','d'],
    3 : ['a','b','g','c','d'],
    4 : ['f','g','b','c'],
    5 : ['a','f','g','c','d'],
    6 : ['a','c','d','e','f','g'],
    7 : ['a','b','c'],
    8 : ['a','b','c','d','e','f','g'],
    9 : ['a','b','c','d','f','g'],
  };

  DisplaySelectedNum(num : number){
    this.ResetDisplay();
    const activeSegments = this.numberMap[num] || [];
    activeSegments.forEach(seg => (this.segments[seg as keyof typeof this.segments]=true))
  }

  ResetDisplay(){
    Object.keys(this.segments).forEach(seg => (this.segments[seg as keyof typeof this.segments]=false));
  }
  DisplaySelectedColor(color:string){
    this.selectedColor=color;
  }
}
