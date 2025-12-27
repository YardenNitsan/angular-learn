import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForLoopsAdvancedComponent } from './for-loops-advanced.component';

describe('ForLoopsAdvancedComponent', () => {
  let component: ForLoopsAdvancedComponent;
  let fixture: ComponentFixture<ForLoopsAdvancedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForLoopsAdvancedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForLoopsAdvancedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
