import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppAboutDialog } from './app-about-dialog';

describe('AppAboutDialog', () => {
  let component: AppAboutDialog;
  let fixture: ComponentFixture<AppAboutDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppAboutDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(AppAboutDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
