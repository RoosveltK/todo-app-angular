import { Component } from '@angular/core';
import { TodoFormComponent } from '../../components/todo-form/todo-form.component';
import { TodoListComponent } from '../../components/todo-list/todo-list.component';

@Component({
  selector: 'app-todo-home',
  imports: [TodoFormComponent, TodoListComponent],
  template: `
    <main class="max-w-2xl mx-auto p-12 bg-slate-800 rounded-2xl shadow-2xl border border-white/5 backdrop-blur-md my-12">
      <header class="text-center mb-10">
        <h1 class="text-4xl font-extrabold bg-gradient-to-br from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">Todo List</h1>
        <p class="text-slate-400 text-lg m-0">Manage your tasks efficiently.</p>
      </header>
      <app-todo-form />
      <app-todo-list />
    </main>
  `,
  styles: ``
})
export class TodoHomeComponent {}
