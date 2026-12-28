import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-app-about-dialog',
  imports: [MatDialogModule, MatButtonModule, MatIconModule, MatDividerModule],
  templateUrl: './app-about-dialog.html',
  styleUrl: './app-about-dialog.css',
})
export class AppAboutDialog {
  private readonly dialogRef = inject(MatDialogRef<AppAboutDialog>);

  // Adjust to match your assets/public folder setup
  readonly flagUrl = 'Flag_of_Diepenbeek.svg.png';

  close(): void {
    this.dialogRef.close();
  }
}
