import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Wbgt } from './wbgt';

describe('Wbgt', () => {
  let component: Wbgt;
  let fixture: ComponentFixture<Wbgt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Wbgt],
    }).compileComponents();

    fixture = TestBed.createComponent(Wbgt);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
