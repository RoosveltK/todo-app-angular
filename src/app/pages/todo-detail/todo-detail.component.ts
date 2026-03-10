import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-detail',
  imports: [RouterLink],
  template: `
    <main class="max-w-2xl mx-auto p-12 bg-slate-800 rounded-2xl shadow-2xl border border-white/5 backdrop-blur-md my-12">
      <header class="text-center mb-10">
        <h1 class="text-4xl font-extrabold bg-gradient-to-br from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">Task Details</h1>
      </header>
      
      @if (todo()) {
        <div class="bg-slate-900/40 p-8 rounded-xl border border-slate-700 text-center">
          <div 
            class="inline-block px-4 py-1.5 rounded-full text-sm font-semibold uppercase tracking-wider mb-6 border"
            [class.bg-emerald-500-10]="todo()?.completed"
            [class.text-emerald-500]="todo()?.completed"
            [class.border-emerald-500-20]="todo()?.completed"
            [class.bg-red-500-10]="!todo()?.completed"
            [class.text-red-500]="!todo()?.completed"
            [class.border-red-500-20]="!todo()?.completed"
          >
            {{ todo()?.completed ? 'Completed' : 'Pending' }}
          </div>
          
          <h2 class="text-2xl text-slate-50 mb-4 leading-relaxed break-words">{{ todo()?.text }}</h2>
          <div class="text-slate-400 text-sm mb-10">
            <span class="font-semibold text-slate-50">ID:</span> {{ todo()?.id }}
          </div>

          <div class="flex justify-center">
             <a routerLink="/" class="inline-flex items-center justify-center font-semibold rounded-xl bg-white/10 text-white px-8 py-3.5 hover:bg-white/15 hover:-translate-y-0.5 transition-all text-base no-underline">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
               Back to List
             </a>
          </div>
        </div>
      } @else {
        <div class="text-center py-12 text-slate-400 flex flex-col items-center">
          <p class="mb-4">Task not found.</p>
          <a routerLink="/" class="inline-flex items-center justify-center font-semibold rounded-xl bg-gradient-to-br from-blue-400 to-purple-500 text-white px-8 py-3.5 shadow-lg hover:-translate-y-0.5 hover:brightness-110 transition-all text-base no-underline">
            Back to List
          </a>
        </div>
      }
    </main>
  `,
  styles: ``
})
export class TodoDetailComponent {
  route = inject(ActivatedRoute);
  todoService = inject(TodoService);

  todo = computed(() => {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) return null;
    const id = parseInt(idParam, 10);
    return this.todoService.todos().find(t => t.id === id) || null;
  });
}
