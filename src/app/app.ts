import { Component, signal, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatMenuModule, MatMenuTrigger } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';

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
  imports: [
    RouterOutlet,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatMenuModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('wheather-ui');

  @ViewChild(MatMenuTrigger) trigger!: MatMenuTrigger;

  activeSubmenu: MenuSubItem[] = [];

  readonly menuItems: MenuEntry[] = [
    {
      label: 'File',
      children: [
        { label: 'New', action: 'new', icon: 'note_add' },
        { label: 'Open via trigger', action: 'open', icon: 'folder_open' },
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

  onSelect(sub: MenuSubItem) {
    console.log('Selected:', sub.action);
  }

  someMethod() {
    this.trigger?.openMenu();
  }

}
