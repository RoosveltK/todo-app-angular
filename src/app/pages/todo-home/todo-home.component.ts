import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoFormComponent } from '../../components/todo-form/todo-form.component';
import { TodoListComponent } from '../../components/todo-list/todo-list.component';
import { UserFormComponent } from '../../components/user-form/user-form.component';
import { UserListComponent } from '../../components/user-list/user-list.component';
import { ToastContainerComponent } from '../../components/toast-container/toast-container.component';
import { UserService } from '../../services/user.service';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-home',
  standalone: true,
  imports: [CommonModule, TodoFormComponent, TodoListComponent, UserFormComponent, UserListComponent, ToastContainerComponent],
  templateUrl: './todo-home.html',
  styles: ``
})
export class TodoHomeComponent {
  userService = inject(UserService);
  todoService = inject(TodoService);

  activeTab: 'todos' | 'users' = 'todos';

  openTodoModal() {
    this.todoService.resetInput();
    this.todoService.editingId.set(null);
    this.todoService.isModalOpen.set(true);
  }

  openUserModal() {
    this.userService.resetInput();
    this.userService.editingUserId.set(null);
    this.userService.isModalOpen.set(true);
  }

  closeTodoModal() {
    this.todoService.isModalOpen.set(false);
  }

  closeUserModal() {
    this.userService.isModalOpen.set(false);
  }
}
