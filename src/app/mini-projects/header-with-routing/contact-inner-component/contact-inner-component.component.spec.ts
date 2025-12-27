import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactInnerComponentComponent } from './contact-inner-component.component';

describe('ContactInnerComponentComponent', () => {
  let component: ContactInnerComponentComponent;
  let fixture: ComponentFixture<ContactInnerComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactInnerComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactInnerComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
