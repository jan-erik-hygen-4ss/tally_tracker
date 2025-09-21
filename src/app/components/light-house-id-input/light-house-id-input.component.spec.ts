import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LightHouseIdInputComponent } from './light-house-id-input.component';

describe('LightHouseIdInputComponent', () => {
  let component: LightHouseIdInputComponent;
  let fixture: ComponentFixture<LightHouseIdInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LightHouseIdInputComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LightHouseIdInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
