import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-list',
  imports: [RouterLink],
  template: `
    <div class="w-full">
      @if (todoService.todos().length === 0) {
        <div class="text-center py-12 text-slate-400 italic bg-slate-900/30 rounded-xl border border-dashed border-slate-700">
          <p class="m-0">No tasks yet. Add one above!</p>
        </div>
      }

      <ul class="flex flex-col gap-4 list-none p-0 m-0">
        @for (todo of todoService.todos(); track todo.id) {
          <li class="flex items-center p-5 bg-white/5 border border-slate-700 rounded-xl transition-all duration-300 gap-5 hover:border-white/15 hover:translate-x-1.5 hover:bg-white/10 group animate-[slideIn_0.4s_ease-out]"
              [class.opacity-60]="todo.completed"
              [class.bg-slate-900-40]="todo.completed">
            
            <label class="relative flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                class="absolute opacity-0 w-0 h-0 peer"
                [checked]="todo.completed"
                (change)="todoService.toggleCompleted(todo.id)"
              />
              <span class="w-6 h-6 border-2 border-slate-700 rounded-md inline-flex items-center justify-center transition-all bg-slate-900/50 peer-checked:bg-emerald-500 peer-checked:border-emerald-500 group-hover:border-blue-500">
                <svg [class.opacity-100]="todo.completed" [class.opacity-0]="!todo.completed" class="w-4 h-4 text-white transition-opacity" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
              </span>
            </label>
            
            <span class="flex-1 text-lg leading-relaxed transition-all break-words"
                  [class.line-through]="todo.completed"
                  [class.text-slate-400]="todo.completed"
                  [class.text-slate-50]="!todo.completed">
              {{ todo.text }}
            </span>
            
            <div class="flex gap-2 opacity-30 transition-opacity duration-200 group-hover:opacity-100">
              <a 
                class="inline-flex items-center justify-center p-2.5 rounded-lg bg-transparent border-none text-slate-400 cursor-pointer hover:bg-white/10 hover:text-emerald-500 transition-colors" 
                title="View Details"
                [routerLink]="['/todo', todo.id]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </a>
              <button 
                class="inline-flex items-center justify-center p-2.5 rounded-lg bg-transparent border-none text-slate-400 cursor-pointer hover:bg-white/10 hover:text-blue-500 transition-colors" 
                title="Edit"
                (click)="todoService.editTodo(todo)"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </button>
              <button 
                class="inline-flex items-center justify-center p-2.5 rounded-lg bg-transparent border-none text-slate-400 cursor-pointer hover:bg-white/10 hover:text-red-500 transition-colors" 
                title="Delete"
                (click)="todoService.deleteTodo(todo.id)"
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
}
