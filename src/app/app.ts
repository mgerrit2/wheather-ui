import { Component, signal, ViewChild, inject } from '@angular/core';
import { MatMenuModule, MatMenuTrigger } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterOutlet } from '@angular/router';

export type MenuAction =
  'new' | 'open' | 'undo' | 'redo' | 'cut' | 'copy' | 'paste' | 'refresh' | 'compact' | 'about';

interface MenuSubItem {
  label: string;
  action: string;
  icon?: string;
  dividerAfter?: boolean;
}

interface MenuEntry {
  label: string;
  children?: MenuSubItem[];
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatButtonModule, MatIconModule, MatDividerModule, MatMenuModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('wheather-ui');

  @ViewChild(MatMenuTrigger) trigger!: MatMenuTrigger;

  private readonly router = inject(Router);

  activeSubmenu: MenuSubItem[] = [];

  // UI state driven by menubar actions
  readonly compactMode = signal(false);
  readonly showAboutDialog = signal(false);
  readonly lastAction = signal<string | null>(null);
  readonly statusMessage = signal<string | null>(null);

  readonly menuItems: MenuEntry[] = [
    {
      label: 'Data',
      children: [
        { label: 'Wheather Data', action: 'WheatherData', icon: 'cloud' },
        { label: 'Wbgt', action: 'wbgt', icon: 'device_thermostat' },
      ],
    },
    {
      label: 'Edit',
      children: [
        { label: 'Undo', action: 'undo', icon: 'undo' },
        { label: 'Redo', action: 'redo', icon: 'redo', dividerAfter: true },
        { label: 'Cut', action: 'cut', icon: 'content_cut' },
        { label: 'Copy', action: 'copy', icon: 'content_copy' },
        { label: 'Paste', action: 'paste', icon: 'content_paste' },
      ],
    },
    {
      label: 'View',
      children: [
        { label: 'Refresh', action: 'refresh', icon: 'refresh' },
        { label: 'Compact mode', action: 'compact', icon: 'density_small' },
      ],
    },
    {
      label: 'Help',
      children: [{ label: 'About', action: 'about', icon: 'info' }],
    },
  ];

  onSelect(sub: MenuSubItem): void {
    this.lastAction.set(sub.action);
    console.log('Selected:', sub.action);

    switch (sub.action) {
      case 'WheatherData':
        this.statusMessage.set('Opened WheatherData.');
        void this.router.navigate(['/wheather']);
        break;
      case 'wbgt':
        this.statusMessage.set('Opening via menu trigger...');
        void this.router.navigate(['/wbgt']);
        break;

      case 'undo':
        this.statusMessage.set('Undo requested.');
        break;

      case 'redo':
        this.statusMessage.set('Redo requested.');
        break;

      case 'cut':
      case 'copy':
      case 'paste':
        this.statusMessage.set(`Clipboard action: ${sub.label}.`);
        break;

      case 'refresh':
        this.statusMessage.set('Refreshing weather data...');
        // TODO: call your weather service refresh method here
        break;

      case 'compact': {
        const next = !this.compactMode();
        this.compactMode.set(next);
        this.statusMessage.set(`Compact mode ${next ? 'enabled' : 'disabled'}.`);
        break;
      }

      case 'about':
        this.showAboutDialog.set(true);
        this.statusMessage.set(`${this.title()} — Angular Material Menubar`);
        break;
    }
  }

  someMethod() {
    this.trigger?.openMenu();
  }
}
