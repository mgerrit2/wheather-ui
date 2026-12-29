import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: 'wheather', renderMode: RenderMode.Client },
  { path: 'wbgt', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Client },
];
