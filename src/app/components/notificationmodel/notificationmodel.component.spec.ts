import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NotificationmodelComponent } from './notificationmodel.component';

describe('NotificationmodelComponent', () => {
  let component: NotificationmodelComponent;
  let fixture: ComponentFixture<NotificationmodelComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NotificationmodelComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NotificationmodelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
