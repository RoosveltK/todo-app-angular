import { Injectable, signal } from '@angular/core';

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  todos = signal<Todo[]>([]);
  todoInput = signal<string>('');
  editingId = signal<number | null>(null);

  saveTodo() {
    const text = this.todoInput().trim();
    if (!text) return;

    const idToEdit = this.editingId();
    if (idToEdit !== null) {
      this.todos.update(todos => 
        todos.map(todo => 
          todo.id === idToEdit ? { ...todo, text } : todo
        )
      );
      this.editingId.set(null);
    } else {
      const newTodo: Todo = {
        id: Date.now(),
        text,
        completed: false
      };
      this.todos.update(todos => [...todos, newTodo]);
    }
    this.todoInput.set('');
  }

  editTodo(todo: Todo) {
    this.todoInput.set(todo.text);
    this.editingId.set(todo.id);
  }

  deleteTodo(id: number) {
    this.todos.update(todos => todos.filter(todo => todo.id !== id));
    if (this.editingId() === id) {
      this.editingId.set(null);
      this.todoInput.set('');
    }
  }

  toggleCompleted(id: number) {
    this.todos.update(todos => 
      todos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }
}
