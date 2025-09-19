import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainingsheetComponent } from './trainingsheet.component';

describe('TrainingsheetComponent', () => {
  let component: TrainingsheetComponent;
  let fixture: ComponentFixture<TrainingsheetComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TrainingsheetComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TrainingsheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
