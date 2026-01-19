import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RapidapiComponent } from './rapidapi.component';

describe('RapidapiComponent', () => {
  let component: RapidapiComponent;
  let fixture: ComponentFixture<RapidapiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RapidapiComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RapidapiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
