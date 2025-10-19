import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildControllerComponent } from './child-controller.component';

describe('ChildControllerComponent', () => {
  let component: ChildControllerComponent;
  let fixture: ComponentFixture<ChildControllerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildControllerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChildControllerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
