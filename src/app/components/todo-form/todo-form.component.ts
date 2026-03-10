import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-form',
  imports: [FormsModule],
  template: `
    <div class="w-full">
      <form class="flex gap-4 mb-10 relative" (submit)="todoService.saveTodo(); $event.preventDefault()">
        <input 
          type="text" 
          class="flex-1 bg-slate-900/60 border border-slate-700 rounded-xl px-5 py-4 text-lg text-slate-50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/25 transition-all shadow-inner placeholder:text-slate-400 font-normal" 
          placeholder="What needs to be done?" 
          [ngModel]="todoService.todoInput()" 
          (ngModelChange)="todoService.todoInput.set($event)"
          name="todoInput"
        />
        <button type="submit" class="inline-flex items-center justify-center font-semibold rounded-xl px-8 py-3.5 bg-gradient-to-br from-blue-400 to-purple-500 text-white shadow-[0_4px_14px_0_rgba(96,165,250,0.39)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(96,165,250,0.23)] hover:brightness-110 active:translate-y-0 transition-all cursor-pointer">
          @if (todoService.editingId() !== null) {
            Update
          } @else {
            Add
          }
        </button>
      </form>
    </div>
  `,
  styles: ``
})
export class TodoFormComponent {
  todoService = inject(TodoService);
}
