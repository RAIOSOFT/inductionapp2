import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkingagreementComponent } from './workingagreement.component';

describe('WorkingagreementComponent', () => {
  let component: WorkingagreementComponent;
  let fixture: ComponentFixture<WorkingagreementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WorkingagreementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WorkingagreementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
