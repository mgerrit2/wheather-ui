import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Wheather } from './wheather';

describe('Wheather', () => {
  let component: Wheather;
  let fixture: ComponentFixture<Wheather>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Wheather],
    }).compileComponents();

    fixture = TestBed.createComponent(Wheather);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
