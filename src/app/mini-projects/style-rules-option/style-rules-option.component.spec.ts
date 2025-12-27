import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StyleRulesOptionComponent } from './style-rules-option.component';

describe('StyleRulesOptionComponent', () => {
  let component: StyleRulesOptionComponent;
  let fixture: ComponentFixture<StyleRulesOptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StyleRulesOptionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StyleRulesOptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
