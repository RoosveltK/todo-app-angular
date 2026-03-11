import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
   <div class="min-h-screen bg-slate-900 text-slate-50 flex flex-col font-sans">
      <router-outlet />
    </div>
  `,
  styles: ``
})
export class App {
}

