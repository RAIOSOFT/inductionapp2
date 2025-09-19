import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Psec3Component } from './psec3.component';

describe('Psec3Component', () => {
  let component: Psec3Component;
  let fixture: ComponentFixture<Psec3Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Psec3Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Psec3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
