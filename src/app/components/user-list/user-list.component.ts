import { Component, inject, Output, EventEmitter } from '@angular/core';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-list',
  standalone: true,
  template: `
    <div class="w-full">
      @if (userService.loading()) {
        <div class="text-center py-12 text-slate-400 italic bg-slate-900/30 rounded-xl border border-dashed border-slate-700">
          <p class="m-0 flex items-center justify-center gap-3">
            <svg class="animate-spin h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            Loading users...
          </p>
        </div>
      } @else if (userService.users().length === 0) {
        <div class="text-center py-12 text-slate-400 italic bg-slate-900/30 rounded-xl border border-dashed border-slate-700">
          <p class="m-0">No users yet. Add one above!</p>
        </div>
      }

      <ul class="flex flex-col gap-4 list-none p-0 m-0">
        @for (user of userService.users(); track user.id) {
          <li class="flex flex-col sm:flex-row items-start sm:items-center p-5 bg-white/5 border border-slate-700 rounded-xl transition-all duration-300 gap-5 hover:border-white/15 hover:translate-x-1.5 hover:bg-white/10 group animate-[slideIn_0.4s_ease-out]">
            
            <div class="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-full text-blue-400 font-bold text-lg shrink-0">
              {{ user.name.charAt(0).toUpperCase() }}
            </div>

            <div class="flex-1 transition-all break-words w-full">
              <div class="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-1">
                <span class="text-lg font-semibold leading-tight text-slate-50">
                  {{ user.name }}
                </span>
                <span class="text-sm text-slate-400">
                  &#64;{{ user.username }}
                </span>
              </div>
              
              @if (user.email) {
                <p class="text-sm text-slate-400 mt-1 mb-0 flex items-center gap-1.5 line-clamp-1 break-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="shrink-0"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  {{ user.email }}
                </p>
              }
            </div>

            <div class="flex gap-2 opacity-30 transition-opacity duration-200 group-hover:opacity-100 self-end sm:self-auto mt-3 sm:mt-0 shrink-0">
              <button 
                class="inline-flex items-center justify-center p-2.5 rounded-lg bg-transparent border-none text-slate-400 cursor-pointer hover:bg-white/10 hover:text-blue-500 transition-colors" 
                title="Edit"
                (click)="userService.editUser(user); editClicked()"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </button>
              <button 
                class="inline-flex items-center justify-center p-2.5 rounded-lg bg-transparent border-none text-slate-400 cursor-pointer hover:bg-white/10 hover:text-red-500 transition-colors" 
                title="Delete"
                (click)="userService.deleteUser(user.id)"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
              </button>
            </div>
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    @keyframes slideIn {
      from { opacity: 0; transform: translateY(-15px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
  `
})
export class UserListComponent {
  userService = inject(UserService);

  @Output() edit = new EventEmitter<void>();

  editClicked() {
    this.edit.emit();
  }
}
