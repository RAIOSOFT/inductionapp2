import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EqualopportunitiesV2Component } from './equalopportunities-v2.component';

describe('EqualopportunitiesV2Component', () => {
  let component: EqualopportunitiesV2Component;
  let fixture: ComponentFixture<EqualopportunitiesV2Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EqualopportunitiesV2Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EqualopportunitiesV2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
