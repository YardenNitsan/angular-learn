import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataTypesWithSignalsComponent } from './data-types-with-signals.component';

describe('DataTypesWithSignalsComponent', () => {
  let component: DataTypesWithSignalsComponent;
  let fixture: ComponentFixture<DataTypesWithSignalsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataTypesWithSignalsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataTypesWithSignalsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
