import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsshowComponent } from './detailsshow.component';

describe('DetailsshowComponent', () => {
  let component: DetailsshowComponent;
  let fixture: ComponentFixture<DetailsshowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DetailsshowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DetailsshowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
