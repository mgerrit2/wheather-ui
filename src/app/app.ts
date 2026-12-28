import { Component, signal, ViewChild, inject, PLATFORM_ID } from '@angular/core';
import { MatMenuModule, MatMenuTrigger } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterOutlet } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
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
      children: [
        { label: 'About', action: 'about', icon: 'info' }
      ],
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

  /**
   * Resolves the correct image path relative to the application's base-href.
   */
  getFullImageUrl(path: any): any {
    // 1. Handle null, undefined, or empty values
    if (!path) {
      return 'profile.jpg';
    }

    // 2. Check if it's an Angular SafeUrl object
    // If it's not a string, it's likely already sanitized, so return it directly.
    if (typeof path !== 'string') {
      return path;
    }

    // 3. Now we know path is a string, we can safely use .startsWith
    if (path.startsWith('http') || path.startsWith('data:')) {
      return path;
    }

    // 4. Remove any leading slash to keep it relative
    return path.startsWith('/') ? path.substring(1) : path;
  }
}

