import { Component } from '@angular/core';
import { ParentDisplayComponent } from './parent-display/parent-display.component';

@Component({
  selector: 'app-root',
  imports: [ParentDisplayComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'SevenSegmentDisplay';
}
