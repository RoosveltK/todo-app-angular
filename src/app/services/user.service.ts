import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { User } from './user.model';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private http = inject(HttpClient);
  private toastService = inject(ToastService);

  users = signal<User[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  userInput = signal<Omit<User, 'id'>>({
    name: '',
    username: '',
    email: ''
  });
  editingUserId = signal<number | null>(null);
  isModalOpen = signal<boolean>(false);

  constructor() {
    this.loadUsers();
  }

  loadUsers() {
    this.loading.set(true);
    this.http.get<User[]>(`${environment.apiUrl}/users`).subscribe({
      next: (data) => {
        this.users.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Failed to load users', err);
        this.error.set('Failed to load users');
        this.loading.set(false);
      }
    });
  }

  saveUser(formValue: Omit<User, 'id'>) {
    if (!formValue.name.trim() || !formValue.username.trim()) return;

    const idToEdit = this.editingUserId();
    if (idToEdit !== null) {
      this.users.update(users =>
        users.map(user =>
          user.id === idToEdit ? { ...user, ...formValue } : user
        )
      );
      this.editingUserId.set(null);
      this.toastService.showSuccess('User updated successfully!');
    } else {
      const newUser: User = {
        id: Date.now(),
        ...formValue
      };
      // Prepend the newly added user to the beginning of the list to match dummy APIs
      this.users.update(users => [newUser, ...users.filter(u => u.id !== newUser.id)]);
      this.toastService.showSuccess('User created successfully!');
    }
    this.resetInput();
  }

  editUser(user: User) {
    this.userInput.set({
      name: user.name,
      username: user.username,
      email: user.email
    });
    this.editingUserId.set(user.id);
    this.isModalOpen.set(true);
  }

  deleteUser(id: number) {
    this.users.update(users => users.filter(user => user.id !== id));
    if (this.editingUserId() === id) {
      this.editingUserId.set(null);
      this.resetInput();
    }
    this.toastService.showSuccess('User deleted successfully!');
  }

  resetInput() {
    this.userInput.set({
      name: '',
      username: '',
      email: ''
    });
  }
}
