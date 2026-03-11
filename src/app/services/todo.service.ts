import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { ToastService } from './toast.service';

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export type PostFormValue = Omit<Post, 'id'>;

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private http = inject(HttpClient);
  private toastService = inject(ToastService);

  private apiUrl = `${environment.apiUrl}/posts`;

  todos = signal<Post[]>([]);
  loading = signal<boolean>(false);
  
  todoInput = signal<PostFormValue>({
    title: '',
    body: '',
    userId: 1
  });
  
  editingId = signal<number | null>(null);
  isModalOpen = signal<boolean>(false);

  constructor() {
    this.loadPosts();
  }

  loadPosts() {
    this.loading.set(true);
    this.http.get<Post[]>(this.apiUrl).subscribe({
      next: (posts) => {
        this.todos.set(posts);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading posts', err);
        this.toastService.showError('Failed to load posts');
        this.loading.set(false);
      }
    });
  }

  saveTodo(formValue: PostFormValue) {
    if (!formValue.title.trim() || !formValue.body.trim()) return;

    const idToEdit = this.editingId();
    
    if (idToEdit !== null) {
      // Update existing post
      this.http.put<Post>(`${this.apiUrl}/${idToEdit}`, {...formValue, id: idToEdit}).subscribe({
        next: (updatedPost) => {
          this.todos.update(posts =>
            posts.map(post => post.id === idToEdit ? { ...post, ...formValue } : post)
          );
          this.editingId.set(null);
          this.resetInput();
          this.toastService.showSuccess('Post updated successfully!');
        },
        error: (err) => {
          console.error('Error updating post', err);
          this.toastService.showError('Failed to update post');
        }
      });
    } else {
      // Create new post
      this.http.post<Post>(this.apiUrl, formValue).subscribe({
        next: (newPost) => {
          // JSONPlaceholder will always return id: 101, so we prepend it
          // We map the returned value to ensure it fits our array
          this.todos.update(posts => [{...newPost}, ...posts]);
          this.resetInput();
          this.toastService.showSuccess('Post created successfully!');
        },
        error: (err) => {
          console.error('Error creating post', err);
          this.toastService.showError('Failed to create post');
        }
      });
    }
  }

  editTodo(post: Post) {
    this.todoInput.set({
      title: post.title,
      body: post.body,
      userId: post.userId
    });
    this.editingId.set(post.id);
    this.isModalOpen.set(true);
  }

  deleteTodo(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        this.todos.update(posts => posts.filter(post => post.id !== id));
        if (this.editingId() === id) {
          this.editingId.set(null);
          this.resetInput();
        }
        this.toastService.showSuccess('Post deleted successfully!');
      },
      error: (err) => {
        console.error('Error deleting post', err);
        this.toastService.showError('Failed to delete post');
      }
    });
  }

  resetInput() {
    this.todoInput.set({
      title: '',
      body: '',
      userId: 1
    });
  }
}
