import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Psec6Component } from './psec6.component';

describe('Psec6Component', () => {
  let component: Psec6Component;
  let fixture: ComponentFixture<Psec6Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Psec6Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Psec6Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
