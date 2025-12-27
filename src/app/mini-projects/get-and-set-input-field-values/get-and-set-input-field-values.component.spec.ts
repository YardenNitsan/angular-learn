import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetAndSetInputFieldValuesComponent } from './get-and-set-input-field-values.component';

describe('GetAndSetInputFieldValuesComponent', () => {
  let component: GetAndSetInputFieldValuesComponent;
  let fixture: ComponentFixture<GetAndSetInputFieldValuesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetAndSetInputFieldValuesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetAndSetInputFieldValuesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
