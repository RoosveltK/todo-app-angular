import { Component, inject, effect, output, EventEmitter, Output } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="w-full bg-slate-900/60 border border-slate-700 rounded-xl p-6 shadow-inner">
      <form [formGroup]="userForm" (ngSubmit)="onSubmit()" class="flex flex-col gap-4">
        
        <!-- Name Input -->
        <div>
          <label class="block text-sm font-medium text-slate-300 mb-1">Name *</label>
          <input
            type="text"
            formControlName="name"
            class="w-full bg-slate-800/80 border border-slate-600 rounded-lg px-4 py-3 text-base text-slate-50 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25 transition-all placeholder:text-slate-400" 
            placeholder="John Doe"
          />
          @if (userForm.get('name')?.invalid && userForm.get('name')?.touched) {
            <span class="text-red-400 text-xs mt-1 block">Name is required</span>
          }
        </div>

        <!-- Username Input -->
        <div>
          <label class="block text-sm font-medium text-slate-300 mb-1">Username *</label>
          <input
            type="text"
            formControlName="username"
            class="w-full bg-slate-800/80 border border-slate-600 rounded-lg px-4 py-3 text-base text-slate-50 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25 transition-all placeholder:text-slate-400" 
            placeholder="johndoe123"
          />
          @if (userForm.get('username')?.invalid && userForm.get('username')?.touched) {
            <span class="text-red-400 text-xs mt-1 block">Username is required</span>
          }
        </div>

        <!-- Email Input -->
        <div>
          <label class="block text-sm font-medium text-slate-300 mb-1">Email</label>
          <input
            type="email"
            formControlName="email"
            class="w-full bg-slate-800/80 border border-slate-600 rounded-lg px-4 py-3 text-base text-slate-50 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25 transition-all placeholder:text-slate-400" 
            placeholder="john@example.com"
          />
        </div>

        <!-- Submit Button -->
        <div class="flex justify-end mt-4">
          @if (userService.editingUserId() !== null) {
            <button type="button" (click)="cancelEdit()" class="mr-3 px-6 py-2.5 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer">
              Cancel
            </button>
          }
          <button 
            type="submit" 
            [disabled]="userForm.invalid"
            class="inline-flex items-center justify-center font-semibold rounded-lg px-8 py-2.5 bg-gradient-to-br from-blue-400 to-purple-500 text-white shadow-[0_4px_14px_0_rgba(96,165,250,0.39)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(96,165,250,0.23)] hover:brightness-110 active:translate-y-0 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
          >
            @if (userService.editingUserId() !== null) {
              Update User
            } @else {
              Add User
            }
          </button>
        </div>
      </form>
    </div>
  `,
  styles: ``
})
export class UserFormComponent {
  userService = inject(UserService);
  fb = inject(FormBuilder);

  @Output() close = new EventEmitter<void>();

  userForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]]
  });

  constructor() {
    effect(() => {
      const currentInput = this.userService.userInput();
      this.userForm.patchValue({
        name: currentInput.name,
        username: currentInput.username,
        email: currentInput.email
      }, { emitEvent: false });
    });
  }

  onSubmit() {
    if (this.userForm.valid) {
      this.userService.saveUser(this.userForm.value);
      this.close.emit();
    }
  }

  cancelEdit() {
    this.userService.editingUserId.set(null);
    this.userService.resetInput();
    this.close.emit();
  }
}
