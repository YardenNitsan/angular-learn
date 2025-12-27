import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginInnerComponentComponent } from './login-inner-component.component';

describe('LoginInnerComponentComponent', () => {
  let component: LoginInnerComponentComponent;
  let fixture: ComponentFixture<LoginInnerComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginInnerComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginInnerComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
