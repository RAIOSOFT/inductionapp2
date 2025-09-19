import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FitnessV2Component } from './fitness-v2.component';

describe('FitnessV2Component', () => {
  let component: FitnessV2Component;
  let fixture: ComponentFixture<FitnessV2Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FitnessV2Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FitnessV2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
