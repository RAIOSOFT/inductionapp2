import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Psec1Component } from './psec1.component';

describe('Psec1Component', () => {
  let component: Psec1Component;
  let fixture: ComponentFixture<Psec1Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Psec1Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Psec1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
