import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModelTrainingdocComponent } from './model-trainingdoc.component';

describe('ModelTrainingdocComponent', () => {
  let component: ModelTrainingdocComponent;
  let fixture: ComponentFixture<ModelTrainingdocComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModelTrainingdocComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModelTrainingdocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
