import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DirectivsLearnComponent } from './directivs-learn.component';

describe('DirectivsLearnComponent', () => {
  let component: DirectivsLearnComponent;
  let fixture: ComponentFixture<DirectivsLearnComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DirectivsLearnComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DirectivsLearnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
