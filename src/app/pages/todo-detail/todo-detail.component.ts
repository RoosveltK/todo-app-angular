import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TodoService } from '../../services/todo.service';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-todo-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    <main class="max-w-3xl mx-auto p-8 sm:p-12 bg-slate-800 rounded-2xl shadow-2xl border border-white/5 backdrop-blur-md my-12">
      <header class="text-center mb-10">
        <h1 class="text-4xl font-extrabold bg-gradient-to-br from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">Post Details</h1>
      </header>
      @if (todo()) {
        <div class="bg-slate-900/40 p-8 rounded-xl border border-slate-700 text-left">
          <div class="flex justify-between items-start mb-6 border-b border-slate-700/50 pb-6">
            <h2 class="text-3xl font-bold text-slate-50 leading-tight break-words flex-1 m-0">{{ todo()?.title }}</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div class="space-y-4">
              <div>
                <h3 class="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1">Body</h3>
                <p class="text-slate-200 text-lg leading-relaxed whitespace-pre-wrap">{{ todo()?.body || 'No content provided.' }}</p>
              </div>
            </div>

            <div class="space-y-4 bg-slate-800/50 p-5 rounded-lg border border-slate-700 h-fit">

              <div class="flex items-center gap-3">
                <div class="p-2 bg-purple-500/10 text-purple-400 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                </div>
                <div>
                  <h3 class="text-xs font-semibold text-slate-400 uppercase tracking-wider m-0">Author</h3>
                  <p class="text-slate-200 font-medium m-0">{{ userName() }}</p>
                </div>
              </div>
              
              <div class="flex items-center gap-3">
                 <div class="p-2 bg-slate-700/50 text-slate-400 rounded-lg">
                   <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
                 </div>
                 <div>
                   <h3 class="text-xs font-semibold text-slate-400 uppercase tracking-wider m-0">Post ID</h3>
                   <p class="text-slate-400 font-mono m-0">#{{ todo()?.id }}</p>
                 </div>
              </div>
            </div>
          </div>

          <div class="flex justify-center pt-6 border-t border-slate-700/50">
             <a routerLink="/" class="inline-flex items-center justify-center font-semibold rounded-xl bg-white/10 text-white px-8 py-3.5 hover:bg-white/15 hover:-translate-y-0.5 transition-all text-base no-underline">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
               Back to List
             </a>
          </div>
        </div>
      } @else {
        <div class="text-center py-12 text-slate-400 flex flex-col items-center">
          <p class="mb-4">Post not found.</p>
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
  userService = inject(UserService);

  todo = computed(() => {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) return null;
    const id = parseInt(idParam, 10);
    return this.todoService.todos().find(t => t.id === id) || null;
  });

  userName = computed(() => {
    const t = this.todo();
    if (!t || !t.userId) return 'Unknown Author';
    const user = this.userService.users().find(u => u.id === t.userId);
    return user ? user.name : `User ${t.userId}`;
  });
}
