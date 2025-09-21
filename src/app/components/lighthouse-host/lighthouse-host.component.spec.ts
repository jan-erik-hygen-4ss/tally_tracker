import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LighthouseHostComponent } from './lighthouse-host.component';

describe('LighthouseHostComponent', () => {
  let component: LighthouseHostComponent;
  let fixture: ComponentFixture<LighthouseHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LighthouseHostComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LighthouseHostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
