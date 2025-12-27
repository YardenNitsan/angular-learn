import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderWithRoutingComponent } from './header-with-routing.component';

describe('HeaderWithRoutingComponent', () => {
  let component: HeaderWithRoutingComponent;
  let fixture: ComponentFixture<HeaderWithRoutingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderWithRoutingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderWithRoutingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
