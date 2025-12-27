import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutInnerComponentComponent } from './about-inner-component.component';

describe('AboutInnerComponentComponent', () => {
  let component: AboutInnerComponentComponent;
  let fixture: ComponentFixture<AboutInnerComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutInnerComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutInnerComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
