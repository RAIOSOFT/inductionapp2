import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CriminalFormComponent } from './criminal-form.component';

describe('CriminalFormComponent', () => {
  let component: CriminalFormComponent;
  let fixture: ComponentFixture<CriminalFormComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CriminalFormComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CriminalFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
