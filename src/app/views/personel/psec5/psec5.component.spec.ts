import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Psec5Component } from './psec5.component';

describe('Psec5Component', () => {
  let component: Psec5Component;
  let fixture: ComponentFixture<Psec5Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Psec5Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Psec5Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
