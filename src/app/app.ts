import { Component, signal, ViewChild, inject } from '@angular/core';
import { MatMenuModule, MatMenuTrigger } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterOutlet } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { AppAboutDialog } from './help/app-about-dialog/app-about-dialog';

export type MenuAction = 'weatherData' | 'wbgt' | 'refresh' | 'compact' | 'about';

interface MenuSubItem {
  label: string;
  action: string;
  icon?: string;
  dividerAfter?: boolean;
}

interface MenuEntry {
  label: string;
  action?: MenuAction;
  icon?: string;
  children?: MenuSubItem[];
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatButtonModule, MatIconModule, MatDividerModule, MatMenuModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Wheather UI');

  @ViewChild(MatMenuTrigger) trigger!: MatMenuTrigger;

  private readonly router = inject(Router);

  private readonly dialog = inject(MatDialog);

  activeSubmenu: MenuSubItem[] = [];

  // UI state driven by menubar actions
  readonly compactMode = signal(false);
  readonly showAboutDialog = signal(false);
  readonly lastAction = signal<string | null>(null);
  readonly statusMessage = signal<string | null>(null);

  readonly menuItems: MenuEntry[] = [
    {
      label: 'Weather Data',
      action: 'weatherData',
      icon: 'cloud',
    },
    {
      label: 'Wbgt',
      action: 'wbgt',
      icon: 'device_thermostat',
    },
    {
      label: 'Help',
      children: [{ label: 'About', action: 'about', icon: 'info' }],
    },
  ];

  onSelect(item: MenuEntry | MenuSubItem): void {
    if (!item.action) {
      return;
    }

    this.lastAction.set(item.action);
    console.log('Selected:', item.action);

    switch (item.action) {
      case 'weatherData':
        this.statusMessage.set(`${this.title()} — Wheather data`);
        void this.router.navigate(['/wheather']);
        break;

      case 'wbgt':
        this.statusMessage.set(`${this.title()} — WBGT Safety Calculator`);
        void this.router.navigate(['/wbgt']);
        break;

      case 'about':
        this.dialog.open(AppAboutDialog, {
          width: '320px',
          disableClose: false,
        });
        break;
    }
  }
}
