import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { InductioncertificateComponent } from './inductioncertificate.component';

describe('InductioncertificateComponent', () => {
  let component: InductioncertificateComponent;
  let fixture: ComponentFixture<InductioncertificateComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ InductioncertificateComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(InductioncertificateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
