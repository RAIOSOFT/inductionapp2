import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Psec2Component } from './psec2.component';

describe('Psec2Component', () => {
  let component: Psec2Component;
  let fixture: ComponentFixture<Psec2Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Psec2Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Psec2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
