import { Component, inject, effect, EventEmitter, Output } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TodoService } from '../../services/todo.service';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-todo-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="w-full bg-slate-900/60 border border-slate-700 rounded-xl p-6 shadow-inner">
      <form [formGroup]="todoForm" (ngSubmit)="onSubmit()" class="flex flex-col gap-4">
        
        <!-- Title Input -->
        <div>
          <label class="block text-sm font-medium text-slate-300 mb-1">Title *</label>
          <input
            type="text"
            formControlName="title"
            class="w-full bg-slate-800/80 border border-slate-600 rounded-lg px-4 py-3 text-base text-slate-50 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25 transition-all placeholder:text-slate-400" 
            placeholder="Post Title"
          />
          @if (todoForm.get('title')?.invalid && todoForm.get('title')?.touched) {
            <span class="text-red-400 text-xs mt-1 block">Title is required</span>
          }
        </div>

        <!-- User (Author) -->
        <div>
          <label class="block text-sm font-medium text-slate-300 mb-1">Author</label>
          <select
            formControlName="userId"
            class="w-full bg-slate-800/80 border border-slate-600 rounded-lg px-4 py-3 text-base text-slate-50 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25 transition-all hover:cursor-pointer"
          >
            @if (userService.loading()) {
              <option disabled>Loading users...</option>
            }
            @for (user of userService.users(); track user.id) {
              <option [ngValue]="user.id">{{ user.name }} ({{ user.username }})</option>
            }
          </select>
        </div>

        <!-- Body / Description -->
        <div>
          <label class="block text-sm font-medium text-slate-300 mb-1">Body *</label>
          <textarea
            formControlName="body"
            rows="5"
            class="w-full bg-slate-800/80 border border-slate-600 rounded-lg px-4 py-3 text-base text-slate-50 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25 transition-all placeholder:text-slate-400 resize-none" 
            placeholder="Write your post content here..."
          ></textarea>
          @if (todoForm.get('body')?.invalid && todoForm.get('body')?.touched) {
            <span class="text-red-400 text-xs mt-1 block">Body is required</span>
          }
        </div>

        <!-- Submit Button -->
        <div class="flex justify-end mt-2">
          @if (todoService.editingId() !== null) {
            <button type="button" (click)="cancelEdit()" class="mr-3 px-6 py-2.5 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer">
              Cancel
            </button>
          }
          <button 
            type="submit" 
            [disabled]="todoForm.invalid"
            class="inline-flex items-center justify-center font-semibold rounded-lg px-8 py-2.5 bg-gradient-to-br from-blue-400 to-purple-500 text-white shadow-[0_4px_14px_0_rgba(96,165,250,0.39)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(96,165,250,0.23)] hover:brightness-110 active:translate-y-0 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
          >
            @if (todoService.editingId() !== null) {
              Update Post
            } @else {
              Add Post
            }
          </button>
        </div>
      </form>
    </div>
  `,
  styles: ``
})
export class TodoFormComponent {
  todoService = inject(TodoService);
  userService = inject(UserService);
  fb = inject(FormBuilder);

  @Output() close = new EventEmitter<void>();

  todoForm: FormGroup = this.fb.group({
    title: ['', Validators.required],
    body: ['', Validators.required],
    userId: [null, Validators.required]
  });

  constructor() {
    effect(() => {
      const currentInput = this.todoService.todoInput();
      this.todoForm.patchValue({
        title: currentInput.title,
        body: currentInput.body,
        userId: currentInput.userId
      }, { emitEvent: false });
    });
  }

  onSubmit() {
    if (this.todoForm.valid) {
      this.todoService.saveTodo(this.todoForm.value);
      this.close.emit();
    }
  }

  cancelEdit() {
    this.todoService.editingId.set(null);
    this.todoService.resetInput();
    this.close.emit();
  }
}
