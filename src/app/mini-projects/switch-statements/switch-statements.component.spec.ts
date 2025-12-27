import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwitchStatementsComponent } from './switch-statements.component';

describe('SwitchStatementsComponent', () => {
  let component: SwitchStatementsComponent;
  let fixture: ComponentFixture<SwitchStatementsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SwitchStatementsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SwitchStatementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
