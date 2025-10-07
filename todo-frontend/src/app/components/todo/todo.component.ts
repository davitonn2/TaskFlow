import { Component, OnInit, AfterViewInit, ViewChildren, QueryList, ElementRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, style, transition, animate } from '@angular/animations';
import { TodoService } from '../../services/todo.service';
import { Todo } from '../../models/todo.model';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css'],
  animations: [
    trigger('fade', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-10px)' }),
        animate('200ms', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('200ms', style({ opacity: 0, transform: 'translateX(50px)' }))
      ])
    ])
  ]
})

export class TodoComponent implements OnInit, AfterViewInit {

  // 3. PEGAMOS UMA REFERÊNCIA DE TODAS AS TEXTAREAS DA TELA
  @ViewChildren('taskTextarea') textareas!: QueryList<ElementRef<HTMLTextAreaElement>>;

  newTask: string = '';
  todos: Todo[] = [];
  private todoService = inject(TodoService);

  ngOnInit(): void {
    this.loadTodos();
  }

  // 4. ESTE MÉTODO RODA DEPOIS QUE A TELA É DESENHADA
  ngAfterViewInit(): void {
    // Escutamos por mudanças na lista de textareas (quando uma tarefa é adicionada/removida)
    this.textareas.changes.subscribe(() => {
      this.resizeAllTextareas();
    });
  }

  loadTodos(): void {
    this.todoService.getTodos().subscribe(tasks => {
      this.todos = tasks.map(t => ({ ...t, editando: false }));

      // aguarda o Angular renderizar antes de redimensionar
      queueMicrotask(() => this.resizeAllTextareas());
    });
  }

  addTodo(): void {
    const taskDescription = this.newTask.trim();
    if (taskDescription) {
      this.todoService.addTodo({ description: taskDescription }).subscribe(newTodo => {
        this.todos.push({ ...newTodo, editando: false });
        this.newTask = '';

        // força o ajuste do textarea depois que a DOM atualiza
        requestAnimationFrame(() => this.resizeAllTextareas());
      });
    }
  }

  editar(todo: Todo): void {
    todo.editando = true;
  }

  salvarEdicao(todo: Todo): void {
    todo.editando = false;
    this.todoService.updateTodo(todo).subscribe({
      next: updated => {
        const index = this.todos.findIndex(t => t.id === todo.id);
        if (index !== -1) this.todos[index] = updated;
      },
      error: err => console.error(err)
    });
  }

  removeTodo(todo: Todo): void {
    this.todoService.deleteTodo(todo.id).subscribe(() => {
      this.todos = this.todos.filter(t => t.id !== todo.id);
    });
  }

  toggleDone(todo: Todo): void {
    this.todoService.updateTodoStatus(todo.id, todo.done).subscribe({
      next: updated => {
        todo.done = updated.done;
      },
      error: err => {
        console.error(err);
      }
    });
  }

  trackById(index: number, item: Todo): number {
    return item.id;
  }

  // 6. MELHORAMOS A FUNÇÃO DE RESIZE
  autoResize(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;
    this.resizeTextarea(textarea);
  }

  // Nova função para ajustar todas as textareas de uma vez
  resizeAllTextareas(): void {
    this.textareas.forEach(textareaRef => {
      const ta = textareaRef.nativeElement;
      ta.style.height = 'auto';
      ta.style.height = ta.scrollHeight + 'px';
    });
  }

  // Lógica de resize centralizada
  resizeTextarea(textarea: HTMLTextAreaElement): void {
    if (textarea) {
      textarea.style.height = 'auto'; // Reseta a altura
      textarea.style.height = textarea.scrollHeight + 'px'; // Ajusta para a altura do conteúdo
    }
  }
}
