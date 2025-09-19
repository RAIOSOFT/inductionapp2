import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Psec4Component } from './psec4.component';

describe('Psec4Component', () => {
  let component: Psec4Component;
  let fixture: ComponentFixture<Psec4Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Psec4Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Psec4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
