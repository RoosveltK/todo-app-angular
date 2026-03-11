import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TodoService } from '../../services/todo.service';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="w-full">
      @if (todoService.loading()) {
        <div class="text-center py-12 text-slate-400 italic bg-slate-900/30 rounded-xl border border-dashed border-slate-700">
          <p class="m-0 flex items-center justify-center gap-3">
            <svg class="animate-spin h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            Loading posts...
          </p>
        </div>
      } @else if (todoService.todos().length === 0) {
        <div class="text-center py-12 text-slate-400 italic bg-slate-900/30 rounded-xl border border-dashed border-slate-700">
          <p class="m-0">No posts yet. Add one above!</p>
        </div>
      }

      <ul class="flex flex-col gap-4 list-none p-0 m-0">
        @for (post of todoService.todos(); track post.id) {
          <li class="flex flex-col sm:flex-row items-start sm:items-center p-5 bg-white/5 border border-slate-700 rounded-xl transition-all duration-300 gap-5 hover:border-white/15 hover:translate-x-1.5 hover:bg-white/10 group animate-[slideIn_0.4s_ease-out]">
            
            <!-- Removed the checkbox since posts are not completable -->

            <div class="flex-1 transition-all break-words w-full">
              <div class="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-2">
                <span class="text-lg font-semibold leading-tight text-slate-50">
                  {{ post.title }}
                </span>
                
                <div class="flex flex-wrap gap-2 text-xs">
                  <span class="px-2 py-0.5 rounded-full bg-blue-900/40 border border-blue-800/50 text-blue-300 flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    {{ getUserName(post.userId) }}
                  </span>
                </div>
              </div>
              
              <p class="text-sm text-slate-400 mt-1 mb-0 line-clamp-2">{{ post.body }}</p>
            </div>

            <div class="flex gap-2 opacity-30 transition-opacity duration-200 group-hover:opacity-100 self-end sm:self-auto mt-3 sm:mt-0">
              <a 
                class="inline-flex items-center justify-center p-2.5 rounded-lg bg-transparent border-none text-slate-400 cursor-pointer hover:bg-white/10 hover:text-emerald-500 transition-colors" 
                title="View Details"
                [routerLink]="['/post', post.id]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </a>
              <button 
                class="inline-flex items-center justify-center p-2.5 rounded-lg bg-transparent border-none text-slate-400 cursor-pointer hover:bg-white/10 hover:text-blue-500 transition-colors" 
                title="Edit"
                (click)="todoService.editTodo(post)"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </button>
              <button 
                class="inline-flex items-center justify-center p-2.5 rounded-lg bg-transparent border-none text-slate-400 cursor-pointer hover:bg-white/10 hover:text-red-500 transition-colors" 
                title="Delete"
                (click)="todoService.deleteTodo(post.id)"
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
export class TodoListComponent {
  todoService = inject(TodoService);
  userService = inject(UserService);

  getUserName(userId: number): string {
    const user = this.userService.users().find(u => u.id === userId);
    return user ? user.name : `User ${userId}`;
  }
}
