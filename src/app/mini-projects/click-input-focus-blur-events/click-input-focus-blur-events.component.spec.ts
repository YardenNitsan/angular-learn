import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClickInputFocusBlurEventsComponent } from './click-input-focus-blur-events.component';

describe('ClickInputFocusBlurEventsComponent', () => {
  let component: ClickInputFocusBlurEventsComponent;
  let fixture: ComponentFixture<ClickInputFocusBlurEventsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClickInputFocusBlurEventsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClickInputFocusBlurEventsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
